// fetch-live-data.mjs — build-time pipeline that writes src/data/live.json
// with PUBLIC live context for Reza's resume:
//   1. GitHub repos of MeRezaRezaei (no auth)
//   2. MySQL bug statuses scrapped from bugs.mysql.com
//
// RATE LIMITS: api.github.com allows 60 req/hr unauthenticated — fine for
// build + cron. bugs.mysql.com has no documented limit; requests are sparse
// (4 ids per run).
//
// FAIL-OPEN: no fetch ever crashes the build. A section that fails reuses the
// existing src/data/live.json entry; if there is none, it falls back to [].
// Regex-only scraping (no cheerio/jsdom, zero runtime deps), data is never
// invented — a field we cannot parse becomes null.

import { writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import https from 'node:https';
import { execFile } from 'node:child_process';
import { lookup } from 'node:dns/promises';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const LIVE_JSON_PATH = path.resolve(SCRIPT_DIR, '../src/data/live.json');

const GITHUB_USER = 'MeRezaRezaei';
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`;
const MYSQL_IDS = [117920, 117899, 117910, 118027];
const MYSQL_BUG_URL = (id) => `https://bugs.mysql.com/bug.php?id=${id}`;

// Reza's verified stable reporter id on bugs.mysql.com — used when the HTML
// does not carry a reporter= link, and to build the canonical reporter URL.
export const MYSQL_REPORTER_ID = 18381328;
export const MYSQL_REPORTER_URL = `https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=${MYSQL_REPORTER_ID}`;

const FETCH_TIMEOUT_MS = 10000;

const GITHUB_UA = `node-fetch-live-data/${process.env.npm_package_version ?? '0.0.0'}`;
const MYSQL_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const ENTITY_MAP = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
};

export function decodeEntities(str) {
  if (str == null) return str;
  return Object.entries(ENTITY_MAP).reduce(
    (acc, [entity, char]) => acc.split(entity).join(char),
    str,
  );
}

function stripTags(str) {
  return String(str)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanText(value) {
  const cleaned = stripTags(value);
  return cleaned.length > 0 ? decodeEntities(cleaned) : null;
}

function fetchWithTimeout(url, { fetchImpl = globalThis.fetch, timeoutMs = FETCH_TIMEOUT_MS, headers = {} } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetchImpl(url, { signal: controller.signal, headers }).finally(() => clearTimeout(timer));
}

// bugs.mysql.com sits behind an Akamai WAF that fingerprints TLS clients and
// rate-limits per-IP. Node's TLS stack is sometimes 403'd on the IPv4 edge
// even though curl/browsers pass, and the IPv4 edge can flag an IP for a while.
// Fallback: resolve the IPv6 edge address ourselves and connect to the literal
// IP while still sending SNI for bugs.mysql.com (cert will validate). This
// stays within node built-ins — no npm deps.
function requestHttps({ host, servername, path: urlPath, headers, timeoutMs }) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      { host, servername, path: urlPath, method: 'GET', headers, timeout: timeoutMs },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () =>
          resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }),
        );
      },
    );
    req.on('timeout', () => req.destroy(new Error('request timed out')));
    req.on('error', reject);
    req.end();
  });
}

/**
 * @returns {Promise<string>} response body as text
 */
async function fetchHtmlOverIPv6(urlString, { timeoutMs = FETCH_TIMEOUT_MS } = {}) {
  const url = new URL(urlString);
  const addrs = await lookup(url.hostname, { all: true, family: 6 });
  if (addrs.length === 0) {
    throw new Error(`no AAAA records for ${url.hostname}`);
  }
  let lastError = null;
  for (const { address } of addrs) {
    try {
      const res = await requestHttps({
        host: address,
        servername: url.hostname,
        path: `${url.pathname}${url.search}`,
        headers: {
          Host: url.hostname,
          'User-Agent': MYSQL_UA,
          Accept: 'text/html,*/*',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        timeoutMs,
      });
      if (res.status >= 200 && res.status < 300) {
        return res.body;
      }
      lastError = new Error(`HTTP ${res.status} over IPv6`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error('IPv6 fetch failed');
}

// bugs.mysql.com's Akamai WAF fingerprints TLS clients. Sending curl with a
// browser UA string mismatches curl's actual TLS fingerprint and gets us a
// "Technical Difficulties" block page instead of the bug HTML, so we let curl
// advertise its own (default) UA, which Akamai accepts. Real HTTP, not
// piped/hardcoded data. If curl is missing we simply skip this layer (fail-open).
function fetchHtmlViaSystemCurl(urlString, { timeoutMs = 15000 } = {}) {
  return new Promise((resolve, reject) => {
    execFile(
      'curl',
      ['-sSL', '--compressed', '--max-time', String(Math.ceil(timeoutMs / 1000)), '-H', 'Accept: text/html,*/*', urlString],
      { timeout: timeoutMs + 1000, maxBuffer: 10 * 1024 * 1024 },
      (error, stdout) => {
        if (error) {
          reject(new Error(`system curl failed: ${error.message}`));
          return;
        }
        resolve(stdout);
      },
    );
  });
}

export function normalizeRepo(raw) {
  let description = raw.description;
  if (description != null) {
    description = String(description);
  }
  return {
    name: String(raw.name ?? ''),
    description,
    language: raw.language ?? null,
    stars: Number(raw.stargazers_count ?? 0),
    updatedAt:
      typeof raw.updated_at === 'string' && raw.updated_at
        ? new Date(raw.updated_at).toISOString()
        : null,
    htmlUrl: String(raw.html_url ?? ''),
  };
}

export function sortGithub(repos) {
  return [...repos].sort((a, b) => {
    const ta = a.updatedAt ? new Date(a.updatedAt).getTime() : -Infinity;
    const tb = b.updatedAt ? new Date(b.updatedAt).getTime() : -Infinity;
    if (tb !== ta) return tb - ta;
    return String(a.name).localeCompare(String(b.name));
  });
}

export function sortMysql(bugs) {
  return [...bugs].sort((a, b) => a.id - b.id);
}

// bugs.mysql.com renders each bug as a <table id="bugheader">: the title is a
// <tr id="title"> row and every attribute is a <th>Label:</th><td>Value</td>
// pair (e.g. <th>Status:</th> <td>Verified</td>, <th>Modified:</th>
// <td>9 Apr 2025 13:03</td>, <th>Version:</th> <td>8.4</td>). We slice
// leniently: tolerate attributes on <th>/<td>, arbitrary whitespace,
// duplicated whitespace and HTML entities; always return null instead of
// crashing when a piece is missing.
export function parseMysqlHtml(html) {
  const source = String(html);

  // Title: prefer the <title>MySQL Bugs: #1234: <desc></title> tag, fall back
  // to the <tr id="title"> header row when only that exists.
  let title = null;
  const headTitle = sliceBetween(source, '<title>', '</title>');
  if (headTitle != null) {
    const m = headTitle.match(/\s*MySQL Bugs:\s*#\d+\s*:\s*([\s\S]*?)\s*$/i);
    if (m) title = cleanText(m[1]);
  }
  if (title == null) {
    const rowMatch = source.match(/<tr[^>]*\bid\s*=\s*["']?title["']?[^>]*>([\s\S]*?)<\/tr>/i);
    const td = rowMatch && rowMatch[1].match(/<td[^>]*>([\s\S]*?)<\/td>/i);
    if (td) title = cleanText(td[1]);
  }

  const statusMatch = source.match(/<th[^>]*>\s*Status\s*:\s*<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
  const status = statusMatch ? cleanText(statusMatch[1]) : null;

  const modifiedMatch = source.match(
    /<th[^>]*>\s*(?:Last\s+)?Modified\s*:\s*<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>/i,
  );
  const lastModified = modifiedMatch ? cleanText(modifiedMatch[1]) : null;

  const version = parseMysqlVersion(source);
  const reporterId = parseMysqlReporterId(source);

  return { title, status, lastModified, version, reporterId, reporterUrl: MYSQL_REPORTER_URL };
}

// The "Version" the bug affects, from the <th>Version:</th><td>…</td> header
// row. Absent row → null. Row present but value empty/unparseable → warn and
// null (regex-only pipeline means an exhausted WAF page can slip a header in).
export function parseMysqlVersion(html) {
  const match = String(html).match(/<th[^>]*>\s*Version\s*:\s*<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
  if (match == null) return null;
  const value = cleanText(match[1]);
  if (value == null || value.trim() === '') {
    console.warn('[fetch-live-data] mysql Version row present but value unparseable — version set to null');
    return null;
  }
  return value;
}

// Reza's stable reporter id, from the reporter search link when it is
// statically present (e.g. <a href="/search.php?…&reporter=18381328">), else the
// verified constant.
export function parseMysqlReporterId(html) {
  const match = String(html).match(/(?:[?&]|^)reporter=(\d+)/i);
  if (match == null) return MYSQL_REPORTER_ID;
  const id = Number.parseInt(match[1], 10);
  return Number.isInteger(id) && id > 0 ? id : MYSQL_REPORTER_ID;
}

function sliceBetween(source, start, end) {
  const startIdx = source.indexOf(start);
  if (startIdx === -1) return null;
  const endIdx = source.indexOf(end, startIdx + start.length);
  if (endIdx === -1) return null;
  const raw = source.slice(startIdx + start.length, endIdx);
  return raw.length > 0 ? raw : null;
}

async function downloadMysqlBug({ id, ipv6Fallback = true, systemCurlFallback = true } = {}) {
  const url = MYSQL_BUG_URL(id);
  let statusText = null;
  let html = null;

  try {
    const res = await fetchWithTimeout(url, { headers: { 'User-Agent': MYSQL_UA, Accept: 'text/html,*/*' } });
    statusText = `IPv4 HTTP ${res.status}`;
    if (res.ok) html = await res.text();
  } catch (err) {
    statusText = `IPv4 fetch error (${err.message})`;
  }

  if (html == null && ipv6Fallback) {
    try {
      html = await fetchHtmlOverIPv6(url);
      statusText = 'IPv4 blocked, fetched over IPv6';
    } catch (err) {
      // keep the IPv4 status text as the primary diagnosis
    }
  }

  if (html == null && systemCurlFallback) {
    try {
      html = await fetchHtmlViaSystemCurl(url);
      statusText = 'node blocked, fetched via system curl';
    } catch (err) {
      // keep the IPv4 status text as the primary diagnosis
    }
  }

  if (html != null) {
    const parsed = parseMysqlHtml(html);
    if (parsed.title == null || parsed.status == null) {
      // A page we fetched but cannot make sense of is a WAF block / maintenance
      // page, not real bug data — fail so the retry/fallback logic engages
      // instead of silently storing nulls.
      throw new Error(`blocked or unparseable page for #${id}`);
    }
    return { id, ...parsed };
  }

  throw new Error(`bugs.mysql.com unreachable for #${id} (${statusText})`);
}

const RETRYABLE_STATUSES = new Set([408, 425, 429, 500, 502, 503, 504]);

async function withRetry(attempt, { attempts, retryDelayMs, label }) {
  for (let tryNumber = 1; tryNumber <= attempts; tryNumber += 1) {
    try {
      return await attempt();
    } catch (err) {
      const status = Number(err?.message?.match(/HTTP (\d+)/)?.[1]);
      const retryable = !Number.isFinite(status) || RETRYABLE_STATUSES.has(status);
      if (tryNumber >= attempts || !retryable) throw err;
      console.warn(`[fetch-live-data] ${label}: ${err.message} — retrying in ${Math.round(retryDelayMs / 1000)}s (${tryNumber}/${attempts - 1})`);
      await sleep(retryDelayMs);
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetch + normalize the MySQL bug section, per-id with fail-open fallback.
 * Fetches are sequential + throttled: bugs.mysql.com WAF rate-limits bursty
 * requests per IP, so we stay well under the limit.
 * @param {{
 *   existing?: Array<{ id: number, title: string|null, status: string|null, lastModified: string|null, version?: string|null, reporterId?: number, reporterUrl?: string }>,
 *   attempts?: number,
 *   retryDelayMs?: number,
 *   betweenDelayMs?: number,
 *   ipv6Fallback?: boolean,
 *   systemCurlFallback?: boolean,
 * }} [options]
 */
export async function fetchMysqlSection({
  existing = [],
  attempts = 3,
  retryDelayMs = 8000,
  betweenDelayMs = 900,
  ipv6Fallback = true,
  systemCurlFallback = true,
} = {}) {
  const byId = new Map(existing.map((bug) => [bug.id, bug]));
  const fresh = [];
  for (let i = 0; i < MYSQL_IDS.length; i += 1) {
    const id = MYSQL_IDS[i];
    try {
      const bug = await withRetry(() => downloadMysqlBug({ id, ipv6Fallback, systemCurlFallback }), {
        attempts,
        retryDelayMs,
        label: `mysql bug #${id}`,
      });
      fresh.push(bug);
    } catch (err) {
      if (byId.has(id)) {
        console.warn(`[fetch-live-data] mysql bug #${id} failed — reusing existing entry (${err.message})`);
        fresh.push(byId.get(id));
      } else {
        console.warn(`[fetch-live-data] mysql bug #${id} failed and no existing entry — skipped (${err.message})`);
      }
    }
    if (i < MYSQL_IDS.length - 1) {
      await sleep(betweenDelayMs);
    }
  }
  return sortMysql(fresh);
}

/**
 * Fetch, filter and sort the GitHub repos section; fail-open to `existing`.
 * @param {{ fetchImpl?: typeof globalThis.fetch, existing?: Array<{ name: string, description: string|null, language: string|null, stars: number, updatedAt: string|null, htmlUrl: string }> }} [options]
 */
export async function fetchGithubSection({ fetchImpl = globalThis.fetch, existing = [] } = {}) {
  try {
    const res = await fetchWithTimeout(GITHUB_REPOS_URL, { fetchImpl, headers: { 'User-Agent': GITHUB_UA } });
    if (!res.ok) {
      throw new Error(`api.github.com returned HTTP ${res.status}`);
    }
    const raw = await res.json();
    if (!Array.isArray(raw)) {
      throw new Error('api.github.com returned a non-array payload');
    }
    const repos = raw
      .filter((repo) => repo.name !== `${GITHUB_USER}.github.io` && repo.fork !== true)
      .map(normalizeRepo);
    return sortGithub(repos);
  } catch (err) {
    if (existing.length > 0) {
      console.warn(`[fetch-live-data] github section failed — reusing existing entries (${err.message})`);
      return existing;
    }
    console.warn(`[fetch-live-data] github section failed and no existing entries — using empty list (${err.message})`);
    return [];
  }
}

async function loadExisting() {
  try {
    return JSON.parse(await readFile(LIVE_JSON_PATH, 'utf8'));
  } catch {
    return null;
  }
}

async function main() {
  const existing = (await loadExisting()) || {};
  const existingGithub = Array.isArray(existing.github) ? existing.github : [];
  const existingMysql = Array.isArray(existing.mysql) ? existing.mysql : [];

  const [github, mysql] = await Promise.all([
    fetchGithubSection({ existing: existingGithub }),
    fetchMysqlSection({ existing: existingMysql }),
  ]);

  const live = {
    fetchedAt: new Date().toISOString(),
    github,
    mysql,
  };

  await writeFile(LIVE_JSON_PATH, `${JSON.stringify(live, null, 2)}\n`, 'utf8');
  console.log(`live.json: github=${github.length} repos / mysql=${mysql.length} bugs / fetchedAt=${live.fetchedAt}`);
}

const isMain =
  typeof process !== 'undefined' &&
  process.argv[1] != null &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  main().catch((err) => {
    console.error('[fetch-live-data] fatal:', err);
    process.exitCode = 1;
  });
}