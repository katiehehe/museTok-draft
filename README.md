# MuseTok (tiktok-alpha-clone)

Mobile-responsive web app for musicians and singers to upload performance videos, discover content by tags, and connect with creators. Built with React, Vite, TypeScript, Tailwind, TanStack Query, Firebase, Mux, and Algolia.

See [docs/musetok-prd-revised.md](docs/musetok-prd-revised.md) for the full product spec.

## Prerequisites

- Node.js 20+ (via nvm recommended)
- Firebase CLI (`npm install -g firebase-tools`)
- A Firebase project with Auth, Firestore, Storage, and Hosting enabled

## Setup

1. Clone the repo and install dependencies:

```bash
npm install
cd functions && npm install && cd ..
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Add your Firebase web app config to `.env` from the [Firebase console](https://console.firebase.google.com) (Project settings → Your apps → Web app).

4. Link the Firebase project (interactive):

```bash
firebase login
firebase use --add
```

## Development

Start the Vite dev server:

```bash
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`). The app renders in a phone-width layout with bottom navigation.

## Build

```bash
npm run build
npm run preview
```

## Firebase

- **Hosting** serves the `dist/` folder (SPA rewrite to `index.html`)
- **Firestore rules** allow public read of profiles; users can create/update their own doc
- **Cloud Functions** live in `functions/` (stub `helloWorld` endpoint)

Deploy Firestore rules after changes:

```bash
firebase deploy --only firestore:rules
```

Deploy everything (when ready):

```bash
npm run build
firebase deploy
```

## Project structure

```
src/
  app/          # App shell, providers, router
  components/   # UI and layout components
  constants/    # Taxonomy enums (instruments, vocal range, difficulty)
  hooks/        # TanStack Query hooks (Phase 2+)
  lib/          # Firebase, Mux, Algolia, PostHog clients
  pages/        # Route pages
  types/        # Shared TypeScript types
functions/      # Firebase Cloud Functions
docs/           # PRD and product docs
```

## Build phases

| Phase | Status | Scope |
|-------|--------|-------|
| 1 — Scaffold | Done | Tailwind, routing, Firebase init, types, stubs |
| 2 — Auth + profiles | Done | Sign up/in, profile pages, Firestore rules |
| 3 — Upload (free/demo) | Done | Metadata form → Firestore + demo video |
| 4 — Feed + social | Done | Vertical feed, likes, comments, share |
| 5 — Search | Done | Firestore filter search (Algolia later) |
| 6 — Follow graph | Next | Follow/unfollow, counts |

## Environment variables

See [.env.example](.env.example). Never commit real keys. Mux, Algolia, and PostHog keys can be added in later phases.
