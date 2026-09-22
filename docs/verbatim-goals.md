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

- [ ] **Extracted from:** verbatim — "its my resoume that hosted as static page in github" + "you have full permission".
- **Objective:** commit the Goals 1–2 work (src/, tests/, index.html, public/, .github/, docs/, .gitignore,
  .opencode/ untracking) in a clean commit; push `main` to
  https://github.com/MeRezaRezaei/MeRezaRezaei.github.io.git; confirm the pipeline
  source → dist/ → live URL end to end.
- **Success criteria:** `git status` clean; push succeeds; live check of
  https://MeRezaRezaei.github.io/ serves the new title/header (not the scaffold);
  note the one-time manual GitHub setting (Pages Source = "GitHub Actions") as the
  only tolerated external dependency.