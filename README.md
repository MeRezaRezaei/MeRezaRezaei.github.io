# MeRezaRezaei.github.io

Personal resume site for Reza Rezaei — static, hosted on GitHub Pages, with content that tracks live public activity (GitHub repos + MySQL feature-request statuses).

## Features

- Resume content lives in [`src/data/resume.ts`](src/data/resume.ts) as typed, exported data, exercised by unit tests.
- LIVE context from [`src/data/live.json`](src/data/live.json), generated at build time, rendered as badges plus a GitHub Activity strip and MySQL status cards:
  - `live.json.github` — public repos of `MeRezaRezaei` (lang, stars, last update, link).
  - `live.json.mysql` — requested MySQL features: number, title, status, last modified, one feature request per row.
- Dark mode, accessibility (ARIA) and print stylesheet support.
- Bilingual UI: English ⇄ فارسی (Persian) switcher in the sticky header (`src/i18n/en.ts` / `fa.ts`, typed `ResumeContent` shape). Persian renders full RTL (`dir="rtl"`, Vazirmatn) with Jalali dates via `Intl`; the choice persists in `localStorage` (`resume-locale`), default English. Legacy exports in `src/data/resume.ts` remain the English source.
- Criteria-first, proof-first UX: the landing mirrors the visitor's need back before any claim. Two criteria with distinct palettes — **Economy (amber)** vs **IT (run green)**, applied page-wide via `html[data-criteria]` — selectable in the hero and in `CriteriaPaths.vue` (persisted as `resume-criteria`). Inside IT, sub-needs (database-level problem solving, production payments, infrastructure, Telegram) each argue *why I can solve your problem* from checkable evidence (MySQL Verified proposals, live pubg-sell.ir, teleframe on GitHub); inside Economy, research/market/trading needs argue from the OSF DOI, Sharif training and EconoVerse. Every section header carries its visitor question; an Evidence section aggregates eight verifiable proof cards. Focused paths dim (never hide) non-matching sections; print always shows everything. Analysis is persisted in `design-system/reza-rezaei/pages/resume.md`.
- Visual system generated with [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`--design-system`, variance 9 / motion 10 / density 5): persisted in `design-system/reza-rezaei/MASTER.md` + tokens, with a `pages/resume.md` override (dark-first slate/run-green palette, JetBrains Mono + IBM Plex Sans, brutalist visible borders carried by complex GSAP motion, AA-checked light alternative).
- Motion (all `prefers-reduced-motion`/`print` safe): full-screen animated hero — interactive canvas particle field (`ParticleField.vue`, links to cursor), GSAP letter-stagger name entrance, typing role rotator, GSAP count-up stats, parallax orbs/content, skills marquee; Lenis smooth scrolling synced with GSAP ScrollTrigger (`src/lib/scroll.ts`); skills showcase with filter tabs and staggered chips; experience timeline with scroll-drawn rail; sticky nav with scroll-progress bar; `v-reveal` scroll-in, `v-tilt` + `v-spotlight` cards (`src/directives/effects.ts`); `@vueuse/core` for window scroll + reduced-motion. GSAP registration is environment-guarded (`src/lib/gsap.ts`) so non-visual runtimes degrade to static content.
- Deployment never stalls: daily cron deploy plus a weekly Keepalive workflow (`.github/workflows/keepalive.yml`) that records an empty commit only when the repo is 30+ days stale, preventing GitHub's 60-day scheduled-workflow auto-disable.

## The live-data pipeline

[`scripts/fetch-live-data.mjs`](scripts/fetch-live-data.mjs) fetches public data and writes `src/data/live.json`:

- **GitHub**: `https://api.github.com/users/MeRezaRezaei/repos` — public repos only, unauthenticated (60 req/hr limit, fine for build + cron), excludes forks and the `MeRezaRezaei.github.io` repo itself.
- **MySQL**: `https://bugs.mysql.com/bug.php?id={117920,117899,117910,118027}` — title, status and last-modified scraped from bug-header HTML (regex-only, zero runtime deps; the site's WAF may require IPv6 or system-curl fallbacks).
- **Fail-open**: a failed section reuses the existing `live.json` entry, else falls back to `[]`, and logs a warning — a fetch failure never breaks the build.

Run it manually: `npm run fetch:live`.

## Deploy + refresh

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) deploys to GitHub Pages on every push to `main` and on a daily schedule (`cron: '17 4 * * *'`). Each run: `npm ci` → `npm test` → `npm run fetch:live && npm run build` → upload `dist/` as a Pages artifact. The daily cron keeps the resume self-refreshing.

## Local development

```bash
npm install
npm run dev          # Vite dev server
npm test -- --run    # Vitest suite
npm run build        # vue-tsc typecheck + vite build
npm run preview      # serve the built site
```

## Editing content

Edit `src/i18n/en.ts` and `src/i18n/fa.ts` (keep the two dictionaries structurally in parity — enforced by `tests/i18n/locale.spec.ts`), then rebuild. Live-data helpers stay in `src/data/resume.ts`. Nothing is ever fabricated — the only external data pulled is public (GitHub API, bugs.mysql.com).