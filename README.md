# Titanium Agency

A 100% client-side landing page and streamer catalog built with Vite + React + Tailwind CSS. No backend required — all data is persisted in localStorage.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

## Build

```bash
pnpm build
```

Output goes to `dist/` — ready to deploy to Vercel, GitHub Pages, or any static host.

## Pages

- `/` — Marketing landing page
- `/catalog` — Streamer catalog with search, filter, and booking
- `/rankings` — Streamer leaderboard sorted by key metrics

## Tech Stack

- **Vite 6** — build tool
- **React 18** — UI framework
- **React Router 6** — client-side routing
- **Tailwind CSS 3** — styling
- **localStorage** — persistence layer (no database)
- **DiceBear** — avatar generation
