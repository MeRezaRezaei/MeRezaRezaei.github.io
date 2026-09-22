# Verbatim goals index

Dynamic goals extracted from `docs/verbatim.md` + reality so far.
Completed entries are check marked (`[x]`) with evidence. The goal plugin
holds one STATIC infinite goal (anti-stop guard); the stop condition is
checked here and in the skill docs logic: **three consecutive empty
next-goal extractions + verbatim-vs-reality double check** → then final
report at `docs/verbatim-report.md`.

---

## Goal 1 — Rebuild the resume site end to end with ALL original content

- [x] **Extracted from:** verbatim — "i need you to improve it how you can and you have full permission"
  - **DONE 2026-09-22.** Evidence: `npm test` 14 files / 34 tests pass; `npm run build` clean (dist 30.21 kB gzip);
    full content carried from `2a94ac9` incl. Academic Profiles, 4th MySQL highlight (#118027), Research section, GA.
    Files: src/data/resume.ts, 10 components, src/App.vue (research between projects & experience), tests, index.html
    (SEO/OG/Twitter/JSON-LD/canonical/favicon/GA-deferred), .github/workflows/deploy.yml, README.md,
    public/{favicon.svg,robots.txt,sitemap.xml,404.html}. Ruling: `verified:true` on all 4 bug highlights
    (titles all say "(Verified)"); GA kept per old site.
- **Reality:** the site is a bare scaffold (just "Reza Rezaei"), the Vue
  implementation plan exists but only Task 1 was executed; full resume content
  exists in git history at `2a94ac9`.
- **Objective:** implement the Vue 3 static resume app so every section of the
  final old page is rendered: header (name, tagline, Academic Profiles links),
  About, Skills (2 groups), Projects & Initiatives (5 projects incl. the MySQL
  Database Innovation with ALL FOUR verified bug-report links, #117920/#117899/
  #117910/#118027), Research and Publications (Redefining Incentive preprint +
  OSF + DOI), Professional Experience (4), Education & Certifications (8 incl.
  6 certification refs), Languages (2), footer contact mailto. Keep Google
  Analytics (G-Q9G7LB1F0W) as the user had it.
- **Success criteria:** `npm test` passes (data + component + App tests cover
  every section incl. the 4th highlight and Research section); `npm run build`
  type-checks and emits `dist/`; GitHub Pages deploy workflow + README exist;
  index.html carries SEO meta (OG/Twitter/JSON-LD/canonical/favicon);
  robots.txt, sitemap.xml, 404.html present.
- **Files owned (parallel-safe):** `src/data/resume.ts`, `tests/data/resume.spec.ts`,
  `src/components/*` (10 components), `tests/components/*`, `src/App.vue`,
  `tests/app.spec.ts`, `index.html`, `.github/workflows/deploy.yml`, `README.md`,
  `public/{robots.txt,sitemap.xml,404.html,favicon.svg}`.

---

## Goal 2 — Design & accessibility polish layer

- [x] **Extracted from:** verbatim — "i need you to improve it how you can and you have full permission"
  (deep-fact: professional polish before the site goes live; faithful rebuild already DONE).
  - **DONE 2026-09-22.** Evidence: `npm test` 15 files / 44 tests pass; `npm run build` clean
    (dist 30.28 kB gzip); theme.spec.ts 6/6 (prefers-color-scheme, print, :focus-visible, reduced-motion,
    skip-link focus state, color-scheme meta); app tests assert skip-link first focusable, main#main-content,
    header[role=banner] contains nav[aria-label="Academic profiles"], footer[role=contentinfo].
    Ruling: print/hero overrides use !important where scoped styles elsewhere would win.
- **Objective:** dark mode via `prefers-color-scheme` (CSS custom properties, `color-scheme` meta);
  print stylesheet so Save-as-PDF produces a clean ~1-page resume (ink-saving, hide non-essentials);
  accessibility: skip link (first tab stop), `role="banner"` header + `role="contentinfo"` footer,
  `#main-content` landmark, `:focus-visible` rings, contrast fixes; `prefers-reduced-motion` respected;
  subtle hero refinement. No content changes.
- **Success criteria:** `npm test` passes (all existing 34 + new theme/a11y tests); `npm run build` clean
  with vue-tsc zero errors; main.css verifiably contains prefers-color-scheme + @media print +
  :focus-visible + prefers-reduced-motion rules; App test asserts skip-link is first focusable element,
  main#main-content exists, header role banner, footer role contentinfo.
- **Files owned:** `src/assets/main.css`, `index.html` (color-scheme meta), `tests/theme.spec.ts` |
  `src/App.vue`, `src/components/SiteHeader.vue`, `src/components/SiteFooter.vue`,
  `tests/app.spec.ts`, `tests/components/SiteHeader.spec.ts`.

---

## Goal 3 — Ship it: commit, push to GitHub, verify the improved resume goes live

- [x] **Extracted from:** verbatim — "its my resoume that hosted as static page in github" + "you have full permission".
  - **DONE 2026-09-22.** Evidence: commit `e87bd5e` (53 files, +1536/−59) pushed
    `bca8b10..e87bd5e main -> main`; GitHub Actions run 35687585557 "Deploy to GitHub Pages" succeeded
    (gh run watch exit 0); live https://MeRezaRezaei.github.io/ returns HTTP 200 with
    `<title>Reza Rezaei — Backend Developer · Economics Student · Problem Solver</title>`;
    live assets match local dist hashes (index-DE4GxwRD.js 77.1KB, index-DMkLY-sg.css 4.2KB);
    favicon.svg + robots.txt 200. External note: Pages Source = "GitHub Actions" was already
    configured (deploy run executed), so no manual step outstanding.
- **Objective:** commit the Goals 1–2 work (src/, tests/, index.html, public/, .github/, docs/, .gitignore,
  .opencode/ untracking) in a clean commit; push `main` to
  https://github.com/MeRezaRezaei/MeRezaRezaei.github.io.git; confirm the pipeline
  source → dist/ → live URL end to end.
- **Success criteria:** `git status` clean; push succeeds; live check of
  https://MeRezaRezaei.github.io/ serves the new title/header (not the scaffold);
  note the one-time manual GitHub setting (Pages Source = "GitHub Actions") as the
  only tolerated external dependency.

---

## Goal 4 — Browser-level QA of the live rendered resume

- [ ] **Extracted from:** verbatim — "i need you to improve it how you can and you have full permission"
  + reality gap: only unit tests exist; the client-rendered Vue body has never been verified to paint.
- **Objective:** open https://MeRezaRezaei.github.io/ in a real browser; verify all sections render
  (header + Academic Profiles, About, Skills, Projects, Research, Experience, Education, Languages,
  footer), landmarks + skip link, zero console errors/failed resources, dark mode under
  prefers-color-scheme, print CSS present, favicon OK. Fix any defect found, commit, re-verify live.
- **Success criteria:** browser snapshot shows every section with real content; console clean;
  live CSS contains prefers-color-scheme/print/focus-visible/reduced-motion rules; evidence collected.
- [x] **DONE 2026-09-22.** Browser QA via Playwright+system Chrome against the LIVE site:
  status 200, title correct; all 7 sections render (About 678ch, Skills 515ch, Projects 3214ch —
  incl. 4 bug links + Research 344ch + Experience 803ch + Education 1264ch + Languages 47ch);
  7 sections / 11 links / 29 chips; h1 "Reza Rezaei"; skip-link focusable & visible on focus,
  href #main-content; main#main-content, header[role=banner], footer[role=contentinfo]
  ("Contact: merezarezaei@gmail.com"), nav[aria-label="Academic profiles"] → OSF + ORCID;
  **0 console messages, 0 page errors**; dark mode live: bodyBg rgb(15,23,42)=#0f172a, white header
  text, gradient intact; live CSS contains prefers-color-scheme/print/:focus-visible/reduced-motion/.skip-link;
  favicon 200. No defects found → no fix wave needed. QA notes: the lone "failed request" is the GA
  beacon (region1.google-analytics.com) aborting — headless-environment artifact (no consent), the
  gtag tag itself loads; first-focusable probe false-positive due to <link rel=... href> in head
  matching [href] — skip-link confirmed OK via real focus test.
---

# CYCLE 2 — verbatim 2026-09-22 (resume must shine; act as Reza; use knowledge-mem facts)

## Goal 5 — Make the resume shine: surface Reza's real, verifiable substance from Nowledge Mem

- [x] **Extracted from:** cycle-2 verbatim — "i assume you are me and you want to make my rsume
  shine and you ahve all info about me in knowldgemem".
- **Reality:** the live site (cycle 1) faithfully shows the old resume content, but Nowledge Mem
  holds real, verifiable accomplishments the resume undersells. Acting as Reza (pragmatic,
  result-driven), "shine" = the strongest true story: a production Laravel marketplace he built
  and operates (pubg-sell.ir — game-account market, Saman payment settlement, 151 tests), an
  open-source Laravel package (MeRezaRezaei/teleproto — Telegram MTProto facades), and a public
  economics research project (MeRezaRezaei/open-tool-economics + subpage), beside the existing
  MySQL feature requests and "Redefining Incentive" preprint.
- **Objective:** VERIFY each candidate fact/link (HTTP 200, repo exists, real project) then add
  the verified ones to the resume as real content — a production-experience/projects story told
  in Reza's voice, with honest framing (side projects / open source / production systems),
  keeping all existing content intact; data-driven (src/data/resume.ts), typed, tested.
- **Success criteria:** every new link verified live (200) before inclusion; `npm test` passes
  (existing 44 + new data/component tests); `npm run build` clean; site live after push.

## Goal 6 — Infrastructure & Ops depth story (skills-level truth)

- [x] **Extracted from:** cycle-2 verbatim ("make my rsume shine ... you ahve all info about me in
  knowldgemem") + reality after Goal 5: projects now show production substance, but the Technical
  skills group still reads generic while Nowledge Mem holds the real ops story. A resume that shines
  must tell that story where it is true.
- **Objective:** add a data-driven **Infrastructure & DevOps** skill group to src/data/resume.ts
  (3-node Ubuntu 24.04 baremetal cluster; Nginx/HAProxy/Caddy; Tailscale; nftables CDN whitelisting;
  fail2ban; systemd automation; Redis + Kafka pipeline), rendered by the existing Skills section,
  with honest framing (practiced at production scale, not job titles); keep the existing 2 skill
  groups byte-identical. Also a one-line ops note under the pubg-sell.ir project (settlement
  gateway + wallet internals stay REDACTED — public-facing framing only).
- **Success criteria:** new group renders in the Skills section; tests updated (existing 2-groups
  assertions preserved + new group asserted, 50 → ~56); `npm test` fully green; `npm run build`
  clean; no fabricated titles (each skill traceable to Nowledge Mem facts); site live after push.

## Goal 7 — Browser QA of Goals 5–6 on the live site (end-to-end proof)

- [x] **Extracted from:** cycle-2 verbatim + continuation "set the goal and do not stop until you
  make something worth my value" + reality after Goals 5–6: the new shine content (production
  projects, infra skill group, corrected research title, now-focus line, JSON-LD) is verified by
  tests+build, but its LIVE PAINT was never browser-verified — Goal 4 QA predates it. A resume
  that is worth Reza's value must be verified end to end on the actual live page.
- **Objective:** open https://MeRezaRezaei.github.io/ in a real browser; assert the hero now-focus
  line, the 4 new project cards, the Infrastructure & DevOps group, the corrected research title,
  JSON-LD sameAs; zero console/page errors; all 10 linked URLs live; dark mode intact; collect
  screenshots as evidence. Fix any defect found (rerun 52 tests, build clean, push, re-verify
  live). Then log the result in the index.
- **Success criteria:** every assertion PASS on the LIVE site with evidence (screenshots + status
  codes), or a defect found → fixed → 52+ tests green → pushed → live re-verified; QA result
  logged in docs/verbatim-goals.md.

## Goal 8 — Surface "phrase": Reza's published Go language project

- [x] **Extracted from:** cycle-2 verbatim ("make my rsume shine ... you ahve all info about me in
  knowldgemem") + extraction #3: an independent repo scan contradicts "no facts left" — the entire
  resume lacks Go / language-design, yet MeRezaRezaei/phrase is public, verifiable (lexer, gate
  evaluator, internal/algebra/) and is the strongest available differentiator.
- **Objective:** verify https://github.com/MeRezaRezaei/phrase via GitHub API (description,
  language, stars, archived), then add ONE data-driven Project card (title/details/chips/links in
  Resume.ts) with honest framing matching the repo's true description; Go + compiler/interpreter
  chips on the card (skill groups stay byte-identical); existing entries byte-identical.
- **Success criteria:** repo verified (exists, Go, not archived); card renders (dark mode intact,
  zero console errors); 52 existing tests preserved + new assertions green; build clean; pushed
  and live; QA evidence + check mark logged in docs/verbatim-goals.md.

## Goal 9 — Print/PDF export QA of the shone resume (end-to-end, live)

- [x] **Extracted from:** cycle-2 verbatim + continuation "set the goal and do not stop ... worth my
  value" + reality after Goal 8: the cycle-1 print stylesheet was authored for 5 project cards;
  the resume now renders 10 cards + new sections. A resume site's real-world value includes being
  printed / exported to PDF for applications — that path must be verified, not assumed.
- **Objective:** emulate print media on the live site (browser, Playwright emulatedMedia print /
  page.pdf), assert the Goal-2 print CSS still holds: light ink-saving palette (no dark-mode
  leak), non-essentials hidden, 10 project cards and sections not clipped/overlapping; capture
  screenshots + a PDF as evidence; CSS-only fixes if a genuine defect appears (content
  byte-identical).
- **Success criteria:** print emulation PASS on the live site (evidence: screenshot + PDF saved),
  or defect found -> fixed (CSS only) -> 54/54 tests green -> build clean -> pushed -> live print
  re-verified; evidence + check mark logged in docs/verbatim-goals.md.

---

# CYCLE 3 — verbatim 2026-09-22 (think bigger; skills via npx; resume context-dependent on GitHub + MySQL)

## Goal 10 — Live context-dependent resume: data pipeline from GitHub + MySQL activity, scheduled self-refresh

- [x] **Extracted from:** cycle-3 verbatim — "you just made some style change common you must think
  bigger install what ever skill helps you using npx skills and then make my resume the context is
  dependant on my github repo and my activities in mysql".
- **Reality:** cycle 2 shipped verified content but it is STATIC — typed once in src/data/resume.ts.
  Reza's real activity lives in live sources: his public GitHub repos (MeRezaRezaei/teleframe,
  open-tool-economics, phrase, …) and his MySQL feature-request activity (bugs.mysql.com
  #117920/#117899/#117910/#118027 — HTTP 200, curl-able). "Context-dependent" = the resume
  DERIVES from those sources, not from hardcoded text.
- **Objective:** a build-time data pipeline — script/fetch-live-data.mjs pulls public GitHub repo
  data (name/description/language/stars/updatedAt via api.github.com) + scrapes the 4 MySQL bug
  pages (title/status) → writes src/data/live.json (schema-defined, fail-open); the Vue app
  renders project cards with live badges (stars, language, updated date) and live MySQL statuses
  plus a "fetched at" freshness line; GitHub Actions gains a daily schedule cron that refetches,
  rebuilds, redeploys — the resume then tracks his activity automatically. Existing content stays;
  only PUBLIC facts are pulled (honesty rule). Skills installed via npx skills: github-actions-
  templates + web-scraping (global).
- **Success criteria:** pipeline runs clean locally (live.json written with real fetched data);
  `npm test` green (54 existing + new pipeline/component tests); `npm run build` clean with live
  data baked in; deploy.yml has a schedule trigger; pushed; scheduled Actions run succeeds; live
  site shows fetched context (project stars/updated + MySQL status + fetched-at line), verified
  via browser QA; check mark + report.

## Goal 11 — Live "GitHub Activity" strip: surface the fetched repo list

- [x] **Extracted from:** cycle-3 verbatim ("make my resume the context is dependant on my github
  repo ...") + extraction #1: the pipeline fetches 24 public repos each build, but the renderer
  only shows badges on 3 cards — Reza's freshest, most-demonstrative activity (ui2api — TS,
  updated today; goal-driven-parallel-agents — Python; telegram-client; teleframe; phrase) is
  fetched and thrown away. A resume claiming GitHub context must show the context.
- **Objective:** new GitHubActivity component fed from live.json.github, rendering the top ~6 repos
  by updatedAt (name → linked htmlUrl, language chip, stars if > 0, "Updated <date>") with an
  honest "GitHub Activity" heading + "More on GitHub" link to https://github.com/MeRezaRezaei;
  wired into App.vue; null-safe (no invented text); existing content untouched.
- **Success criteria:** strip renders live repos incl. current-activity repos, all links to real
  public repos (each entry forced from api.github.com data — nothing fabricated); 77 existing
  tests preserved + new component tests green; build clean; pushed + live; survives the daily
  cron (data-driven, no dates hardcoded); browser QA; check mark logged.

## Goal 12 — Complete the MySQL context surface (live per-bug fields + canonical reporter link)

- [x] **Extracted from:** cycle-3 verbatim ("... my activities in mysql") + extraction #2: GitHub
  now has a first-class live surface, but "activities in mysql" is still 4 pinned status strings.
  Verified: the 4 bugs share stable reporter id 18381328; the search page renders rows via AJAX
  (a live COUNT is infeasible — no fabricated numbers).
- **Objective:** pipeline additionally extracts per-bug lastModified / version (when present) and
  carries the canonical reporterUrl (https://bugs.mysql.com/search.php?reporter=18381328) into
  live.json (additive fields; fail-open); the MySQL block in Research & Publications renders the
  live fields + a real "All reports by Reza Rezaei" link; minimal README section documents the
  pipeline (how live.json is produced + the cron). Existing content untouched.
- **Success criteria:** live.json gains additive mysql fields with REAL parsed values; 84 existing
  tests + new green; build clean; pushed + live; browser QA shows live MySQL fields + reporter
  link (HTTP 200); README documents it; check mark logged.

### Cycle 3 stop-condition (2026-09-22)
Extraction runs: #1 → Goal 11 · #2 → Goal 12 · #3 → EMPTY · #4 → EMPTY · #5 → EMPTY
(3× consecutive empty extractions). Double check: verbatim's "think bigger + npx skills +
context-dependent on GitHub repo and MySQL activities" vs verified reality (pipeline, live
badges/strip/MySQL surface/cron/README, 93/93 tests, clean builds, 3 live deploys, browser QA
0-console-errors, print QA) — vision fully realized. Report at docs/verbatim-report.md (cycle 3).
