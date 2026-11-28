# Risyadulalim · Portfolio

A mobile-first engineering portfolio built with Vue 3, TypeScript, and Vite. The source for personal details, projects and experience lives in `src/data/`. The single-page Interactive Playground uses regular CSS, a shared purple-lime palette, and project-specific demo colors.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173/Portfolio/`).

## Verify

```sh
npm run type-check
npm run lint
npm run test:unit -- --run
npx playwright install chromium
npm run test:e2e
```

The browser suite tests the production build in desktop and mobile Chromium profiles. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing compatible Chromium installation.

## Build and publish

```sh
npm run build
npm run preview
```

This repository builds under `/Portfolio/` for GitHub Pages. Building or pushing a source branch does not deploy the site.

The build generates `dist/`, including direct HTML entry points for `projects/`, `experience/`, `contact/`, and a `404.html` for static hosts. `dist/` is not source-controlled. Review the candidate before running `npm run deploy`, which publishes the already-built directory to `gh-pages`.

The portfolio is a single scrollable page with in-page anchors, interactive project demos, a work experience timeline, and a direct email link. Older paths resolve to the matching anchor. Case studies and public project links are in `src/data/cases.ts`. Artwork illustrates the engineering topic rather than presenting a product screenshot. The site respects the visitor’s reduced-motion preference.
