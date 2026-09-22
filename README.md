# MeRezaRezaei.github.io

Portfolio and resume of Reza Rezaei — backend developer (PHP/Laravel), economics student and problem solver. Deployed to GitHub Pages at https://merezarezaei.github.io/.

## Tech

- Vue 3 + TypeScript
- Vite 7
- Vitest
- GitHub Actions (deploy to GitHub Pages)

## Development

```bash
npm install
npm run dev
```

## Testing

```bash
npm test
```

## Build

```bash
npm run build
npm run preview
```

## Editing content

Resume content (projects, research, experience, education) lives in [`src/data/resume.ts`](src/data/resume.ts). Edit that file and rebuild.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (and via manual `workflow_dispatch`): it installs dependencies, runs the test suite, builds the site into `dist/`, and deploys it to GitHub Pages.

One-time setup requirement: in the repository, go to **Settings → Pages** and set the Source to **"GitHub Actions"** so Pages serves the workflow's artifact.