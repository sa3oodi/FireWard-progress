# FireWard-progress

A one-page progress snapshot for **FireWard**, an independent multiplayer FPS in development.

**Live site:** https://sa3oodi.github.io/FireWard-progress/

This repository contains **only** the public progress page. It is not the game, it contains no game code or assets, and it never reads from or links to the game's development repository.

---

## What's on the page

1. **Hero**: name, subtitle, one-line description, and a stage badge.
2. **Overall Development Progress**: one owner-set percentage for the whole game.
3. **Current Focus**: one sentence.
4. **Development Status**: what exists now and what is actively being worked on.
5. **Next Milestones**: a short list of goals (not promises).
6. **Roadmap**: six phases with a status each; tap a phase to see what it includes.
7. **Last updated**: the date of the last content change.

A visitor should understand where FireWard stands in a few seconds.

## Updating the page (the only file you need)

All content lives in **[`src/data/project.ts`](src/data/project.ts)**. Edit it, commit, and push to `main`: the site rebuilds and redeploys automatically in about a minute.

- **Overall progress:** edit `overallProgress.percent`. It is the owner's estimate across the whole game lifecycle, never calculated from tasks. Raise it only for meaningful milestones; prototypes aren't finished systems; don't count work twice; keep the big unstarted areas (content, polish, release) in mind.
- **Statuses:** allowed values are `"completed"`, `"in-progress"`, `"planned"`.
- **Development status:** edit `statusList`. Each entry is `{ area, status }` plus an optional `label` (e.g. `"Prototype implemented"`) and an optional one-line `summary`.
- **Current focus / next milestones:** edit `currentFocus` (one sentence) or the `nextMilestones` list.
- **Roadmap:** edit `roadmap`. Each phase has a `title`, a `status`, an optional `note`, and a list of `items`, each with its own `status`. No dates, no per-phase percentages.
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
