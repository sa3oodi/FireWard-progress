# FireWard-progress

The public development hub for **FireWard**, an independent multiplayer FPS in development.

**Live site:** https://sa3oodi.github.io/FireWard-progress/

This repository contains **only** the public progress website: curated, player-facing information about how FireWard is progressing. It is not the game, it contains no game code or assets, and it never reads from or links to the game's development repository.

---

## What's on the site

| Section | What it shows |
| --- | --- |
| **Hero** | Project name, tagline, and key facts (genre, platform, status). |
| **Overview** | What FireWard is and its gameplay pillars. |
| **Progress** | Every development area as a card with an honest status: Completed, In Progress, Planned, or Under Research. Counts are calculated from the data. |
| **Roadmap** | Development grouped into phases. No dates are promised. |
| **Devlog** | Chronological development updates, newest first. |
| **Media** | Approved screenshots and clips (an empty state until real media is shared). |
| **FAQ** | Common questions from players and followers. |

## Updating the site (the only file you need)

All content lives in **[`src/data/project.ts`](src/data/project.ts)**. Edit it, commit, and push to `main`: the site rebuilds and redeploys automatically in about a minute.

Whenever you change anything, also update `LAST_UPDATED` (format `YYYY-MM-DD`). It's shown in the hero and footer.

### Change a development status

Find the item in `milestones` (dashboard) and/or `roadmap` (roadmap phases) and change its `status`:

```ts
status: "completed" | "in-progress" | "planned" | "research"
```

- `completed`: the foundation exists and has been tested (prototype-level unless you say otherwise).
- `in-progress`: being worked on now.
- `planned`: intended, not implemented.
- `research`: approaches are being evaluated.

Use the optional `stage` field (e.g. `"Prototype"`, `"Production"`) to say how far a completed item really is.

### Add a devlog entry

Add an object to the **top** of the `devlog` array (newest first):

```ts
{
  id: "first-tdm-playtest",            // unique, url-safe
  date: "2027-01-15",                  // or null if the exact public date isn't confirmed
  title: "First Team Deathmatch playtest",
  category: "Multiplayer Gameplay",
  status: "completed",
  milestone: "Milestone",              // optional highlight tag
  text: "A short, player-facing description of what happened.",
  media: {                             // optional
    type: "video",
    src: "media/2027-01-tdm-playtest.mp4",
    alt: "Short clip from the first Team Deathmatch playtest",
    poster: "media/2027-01-tdm-playtest.jpg",
  },
},
```

Each entry also gets a shareable link: `https://sa3oodi.github.io/FireWard-progress/#devlog-<id>`.

### Add public media

1. Put the file in [`public/media/`](public/media/). Keep images optimised (JPG/WebP, about 1920 px wide at most) and clips short (MP4/H.264, ideally under 20 MB).
2. Add an entry to the `media` array in `project.ts`:

```ts
{ id: "locomotion-preview", type: "video", src: "media/locomotion-preview.mp4",
  poster: "media/locomotion-preview.jpg", title: "Locomotion preview", caption: "Work-in-progress strafing", date: "2027-01-10" },
```

`src` is relative to `public/`, with no leading slash. The site resolves it under `/FireWard-progress/` automatically.

### Before you push: public-information checklist

Everything in this repository is public. Only publish what you'd show players:

- No game source code, project files, internal docs, or test reports.
- No private repository links, commit hashes, local file paths, or machine details.
- No credentials, tokens, or personal information.
- Only real, approved footage; no mock-ups presented as gameplay.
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
- It installs dependencies, runs `npm run build`, and publishes `dist/` with the official GitHub Pages actions (`upload-pages-artifact` + `deploy-pages`).
- Permissions are least-privilege: `contents: read`, `pages: write`, `id-token: write`. The workflow only reads this repository.
- The site is built for the `/FireWard-progress/` subpath (`base` in [`vite.config.ts`](vite.config.ts)).

**One-time setting:** *Settings → Pages → Build and deployment → Source* must be set to **GitHub Actions**.

## Tech

React + Vite + TypeScript, plain CSS, and self-hosted fonts (Barlow Condensed, Inter). There's no backend, database, analytics, or tracking.

## Project structure

```
FireWard-progress/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── public/                        # copied as-is: favicon, social image, media/
├── scripts/copy-404.mjs           # 404.html fallback for GitHub Pages
├── src/
│   ├── data/project.ts            # ← all site content lives here
│   ├── components/                # page sections
│   ├── lib/                       # small helpers
│   └── styles/global.css          # design system + layout
├── index.html                     # SEO + Open Graph metadata
└── vite.config.ts
```
