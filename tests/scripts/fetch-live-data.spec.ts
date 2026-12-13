import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  normalizeRepo,
  sortGithub,
  sortMysql,
  parseMysqlHtml,
  parseMysqlVersion,
  parseMysqlReporterId,
  MYSQL_REPORTER_ID,
  MYSQL_REPORTER_URL,
  fetchGithubSection,
  fetchMysqlSection,
  decodeEntities,
} from '../../scripts/fetch-live-data.mjs';

const rawRepoFixture = {
  name: 'teleframe',
  description: 'A Laravel game marketplace',
  language: 'PHP',
  stargazers_count: 12,
  updated_at: '2026-09-21T12:00:00Z',
  html_url: 'https://github.com/MeRezaRezaei/teleframe',
  fork: false,
};

function okResponse(body: unknown) {
  return { ok: true, status: 200, text: async () => body as string, json: async () => body };
}

function mysqlHtml(overrides: { status?: string; version?: string } = {}) {
  const version = overrides.version ?? 'All MySQL versions, 8.x, 9.x';
  return `
<html>
  <head><title>MySQL Bugs: #117920: Addressing Developer Pain &amp; Future AI Needs: Integrated Data Management &amp; Storage</title></head>
  <body>
    <div id="content">
      <table id="bugheader">
       <tr id="title">
        <th>Bug&nbsp;#117920</th>
        <td colspan="3">Addressing Developer Pain &amp; Future AI Needs: Integrated Data Management &amp; Storage</td>
       </tr>
       <tr>
        <th>Reporter:</th>
        <td colspan="3"><a href="/search.php?cmd=display&status=All&severity=all&reporter=18381328">Reza Rezaei</a></td>
       </tr>
       <tr>
        <th>Submitted:</th> <td>9 Apr 2025 7:13</td>
        <th>Modified:</th> <td>9 Apr 2025 13:03</td>
       </tr>
       <tr>
        <th>Status:</th>
        <td>
        Verified  </td>
        <th>Impact on me:</th><td>None</td>
       </tr>
       <tr>
        <th>Version:</th><td>${version}</td>
        <th>OS:</th><td>Any</td>
       </tr>
      </table>
    </div>
  </body>
</html>`.replace('__STATUS__', overrides.status ?? '');
}

describe('normalizeRepo', () => {
  it('maps a raw GitHub API repo to the live.json contract', () => {
    expect(normalizeRepo(rawRepoFixture)).toEqual({
      name: 'teleframe',
      description: 'A Laravel game marketplace',
      language: 'PHP',
      stars: 12,
      updatedAt: '2026-09-21T12:00:00.000Z',
      htmlUrl: 'https://github.com/MeRezaRezaei/teleframe',
    });
  });

  it('keeps nullables null and defaults stars to 0', () => {
    const { description, language, updated_at, stargazers_count, ...rest } = rawRepoFixture;
    const normalized = normalizeRepo({ ...rest, description: null, language: null, updated_at: null });
    expect(normalized.description).toBeNull();
    expect(normalized.language).toBeNull();
    expect(normalized.stars).toBe(0);
    expect(normalized.updatedAt).toBeNull();
  });
});

describe('sortGithub', () => {
  it('sorts repos by updatedAt descending', () => {
    const older = { ...normalizeRepo(rawRepoFixture), name: 'older', updatedAt: '2026-01-01T00:00:00.000Z' };
    const newer = { ...normalizeRepo(rawRepoFixture), name: 'newer', updatedAt: '2026-09-01T00:00:00.000Z' };
    expect(sortGithub([older, newer]).map((r) => r.name)).toEqual(['newer', 'older']);
  });

  it('puts repos with no updatedAt last', () => {
    const noDate = { ...normalizeRepo(rawRepoFixture), name: 'no-date', updatedAt: null };
    const dated = { ...normalizeRepo(rawRepoFixture), name: 'dated', updatedAt: '2026-09-01T00:00:00.000Z' };
    expect(sortGithub([noDate, dated]).map((r) => r.name)).toEqual(['dated', 'no-date']);
  });
});

describe('sortMysql', () => {
  it('sorts bugs by id ascending', () => {
    const bugs = [
      { id: 118027, title: 'c', status: 'Verified', lastModified: null },
      { id: 117899, title: 'b', status: 'Verified', lastModified: null },
      { id: 117920, title: 'a', status: 'Verified', lastModified: null },
    ];
    expect(sortMysql(bugs).map((b) => b.id)).toEqual([117899, 117920, 118027]);
  });
});

describe('parseMysqlHtml', () => {
  it('extracts title, status, lastModified, version and reporter data from bugs.mysql.com HTML', () => {
    const parsed = parseMysqlHtml(mysqlHtml());
    expect(parsed.title).toBe('Addressing Developer Pain & Future AI Needs: Integrated Data Management & Storage');
    expect(parsed.status).toBe('Verified');
    expect(parsed.lastModified).toBe('9 Apr 2025 13:03');
    expect(parsed.version).toBe('All MySQL versions, 8.x, 9.x');
    expect(parsed.reporterId).toBe(MYSQL_REPORTER_ID);
    expect(parsed.reporterUrl).toBe(MYSQL_REPORTER_URL);
  });

  it('returns nulls instead of crashing on unrecognizable HTML', () => {
    const parsed = parseMysqlHtml('<html><body><p>CAPTCHA / maintenance</p></body></html>');
    expect(parsed).toEqual({
      title: null,
      status: null,
      lastModified: null,
      version: null,
      reporterId: MYSQL_REPORTER_ID,
      reporterUrl: MYSQL_REPORTER_URL,
    });
  });

  it('parses the version row into a string (mirroring real bug 118027)', () => {
    const parsed = parseMysqlHtml(mysqlHtml({ version: '10.x (Future Planning / Major Architecture)' }));
    expect(parsed.version).toBe('10.x (Future Planning / Major Architecture)');
  });

  it('returns null version when no Version row exists', () => {
    const html = mysqlHtml().replace(/<th>Version:<\/th><td>.*?<\/td>/i, '');
    expect(parseMysqlHtml(html).version).toBeNull();
    expect(parseMysqlVersion(html)).toBeNull();
  });

  it('warns and nulls version when the Version row is present but empty', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const html = mysqlHtml().replace('All MySQL versions, 8.x, 9.x', '&nbsp;');
    expect(parseMysqlVersion(html)).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('falls back to the verified constants when the reporter link is absent', () => {
    const html = mysqlHtml().replace(/<a href="\/search\.php\?[^"]*reporter=\d+"[^>]*>Reza Rezaei<\/a>/i, '');
    expect(parseMysqlReporterId(html)).toBe(MYSQL_REPORTER_ID);
    expect(parseMysqlHtml(html).reporterId).toBe(MYSQL_REPORTER_ID);
  });

  it('exposes the canonical reporter constants', () => {
    expect(MYSQL_REPORTER_ID).toBe(18381328);
    expect(MYSQL_REPORTER_URL).toBe('https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328');
  });

  it('decodes HTML entities in titles', () => {
    expect(decodeEntities('A &amp; B &#39;quote&#39; &nbsp;x')).toBe('A & B \'quote\'  x');
  });
});

describe('fail-open behaviour (mocked fetch, no network)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('github section falls back to existing data when the fetch rejects', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('NETWORK DOWN'))));
    const existing = [normalizeRepo(rawRepoFixture)];
    const result = await fetchGithubSection({ existing });
    expect(result).toEqual(existing);
  });

  it('github section returns [] when fetch fails and there is no existing data', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('NETWORK DOWN'))));
    expect(await fetchGithubSection({ existing: [] })).toEqual([]);
  });

  it('github section filters profile repo and forks, preferring fresh data', async () => {
    const raw = [
      rawRepoFixture,
      { ...rawRepoFixture, name: 'MeRezaRezaei.github.io', fork: false },
      { ...rawRepoFixture, name: 'forked-thing', fork: true },
    ];
    vi.stubGlobal('fetch', vi.fn(async () => okResponse(raw)));
    const result = await fetchGithubSection({ existing: [] });
    expect(result.map((r) => r.name)).toEqual(['teleframe']);
  });

  it('mysql section keeps fresh entries for ids that succeed and existing entries for ids that fail', async () => {
    const existing = [
      { id: 117920, title: 'OLD title', status: 'Open', lastModified: 'old date' },
      { id: 117899, title: 'A', status: 'Verified', lastModified: null },
    ];
    vi.stubGlobal(
      'fetch',
      vi.fn((url) =>
        String(url).includes('117920')
          ? Promise.resolve(okResponse(mysqlHtml()))
          : Promise.reject(new Error('NETWORK DOWN')),
      ),
    );
    const result = await fetchMysqlSection({ existing, retryDelayMs: 0, betweenDelayMs: 0, attempts: 2, ipv6Fallback: false, systemCurlFallback: false });
    const byId = new Map(result.map((b) => [b.id, b]));
    expect(byId.get(117920).title).toBe('Addressing Developer Pain & Future AI Needs: Integrated Data Management & Storage');
    expect(byId.get(117920).status).toBe('Verified');
    expect(byId.get(117899)).toEqual(existing[1]);
    expect(result.map((b) => b.id)).toEqual([117899, 117920]);
  });
});