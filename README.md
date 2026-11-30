# FireWard-progress

A one-page progress snapshot for **FireWard**, an independent multiplayer FPS in development.

**Live site:** https://sa3oodi.github.io/FireWard-progress/

This repository contains **only** the public progress page. It is not the game, it contains no game code or assets, and it never reads from or links to the game's development repository.

---

## What's on the page

1. **Hero**: name, subtitle, one-line description, and a stage badge.
2. **Development Status**: a progress bar with a percentage, then each area with a small status indicator.
3. **Current Focus**: one sentence.
4. **Next**: one sentence.
5. **Last updated**: the date of the last content change.

That's all, on purpose. A visitor should understand where FireWard stands in a few seconds.

## Updating the page (the only file you need)

All content lives in **[`src/data/project.ts`](src/data/project.ts)**. Edit it, commit, and push to `main`: the site rebuilds and redeploys automatically in about a minute.

- **A status:** change an item's `status` in `statusList`. Allowed values: `"complete"`, `"prototype-complete"`, `"in-progress"`, `"planned"`.
- **Add or rename an area:** add or edit an `{ area, status }` entry in `statusList`.
- **Progress bar:** by default `progress.percent` is `null` and the percentage is calculated from `statusList` (areas that are complete or prototype-complete, out of all areas). Set it to a number from 0 to 100 to show your own figure instead, and adjust `progress.label` so it says what the number measures.
- **Current focus / next step:** edit `currentFocus` or `nextStep` (keep each to one sentence).
- **Stage badge or description:** edit `project.stage` or `project.description`.
- **Always:** set `LAST_UPDATED` (format `YYYY-MM-DD`) to the day you made the change.

### Before you push: public-information checklist

Everything in this repository is public. Only publish what you'd show players:

- No game source code, project files, internal docs, or test reports.
- No private repository links, commit hashes, local file paths, or machine details.
- No credentials, tokens, or personal information.
- No invented dates, percentages, or player numbers.

## Running locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # production build into dist/
npm run preview   # serve the production build at http://localhost:4173/FireWard-progress/
```

## How deployment works

- [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` (and can be run manually from the **Actions** tab).
- It installs dependencies, runs `npm run build`, and publishes `dist/` with the official GitHub Pages actions.
- Permissions are least-privilege: `contents: read`, `pages: write`, `id-token: write`. The workflow only reads this repository.
- The site is built for the `/FireWard-progress/` subpath (`base` in [`vite.config.ts`](vite.config.ts)).
- One-time setting (already done): *Settings → Pages → Build and deployment → Source* is **GitHub Actions**.

## Tech

React + Vite + TypeScript, plain CSS, and self-hosted fonts (Barlow Condensed, Inter). No backend, database, analytics, or tracking.

```
FireWard-progress/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── public/                        # favicon, touch icon, social preview image
├── scripts/copy-404.mjs           # 404.html fallback for GitHub Pages
├── src/
│   ├── data/project.ts            # ← all page content lives here
│   ├── components/                # Hero, StatusList, Footer
│   └── styles/global.css          # palette + layout
├── index.html                     # SEO + Open Graph metadata
└── vite.config.ts
```
