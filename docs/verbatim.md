# Verbatim — the fixed point

> Raw user words, kept whole. Spelling fixes only, never paraphrased.
> Re-read this file at every goal boundary and after every context compaction.

## User's goal (2026-09-22)

> the thing is this project is not a project with full verbatim its my resoume
> that hosted as static page in github and i need you to improve it how you can
> and you have full permission

## Site identity

- Repo: `MeRezaRezaei.github.io` — GitHub Pages **user site** (serves at domain root).
- Owner: Reza Rezaei — Backend Developer | Economics Student | Problem Solver.
- Tech: Vite + Vue 3 + TypeScript, Vitest + @vue/test-utils, GitHub Actions deploy.

## Ground truth of resume content (appendices — not user words)

- The site was previously a single-file Bootstrap page. Final old version:
  commit `2a94ac9` (`index.html`, `style.css`, `script.js` in git history).
- The implementation plan `docs/superpowers/plans/2026-09-03-vue-static-resume-site.md`
  contains typed data + components, but its `resume.ts` **drops content present
  in the final old page** (Academic Profiles, 4th MySQL highlight, Research and
  Publications section). The rebuilt site MUST carry the full final old content.