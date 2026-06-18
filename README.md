# DuckQuote AI

DuckQuote AI is a recovered Next.js quoting-app snapshot. The public repo was missing its tracked app pages, so this pass restores a minimal App Router landing page and a safe middleware stub so the project can build and run again.

## Status

- Previous status: blocked partial Next.js setup
- Current status: runnable recovery build verified on Windows
- Verified on 2026-06-18: `npm install`, `npm run build`, `npm run dev -- --hostname 127.0.0.1 --port 3032`

## Tech stack

- Next.js App Router
- React
- TypeScript

## What works now

- Next.js production build completes successfully
- The root route serves a working quoting-app style landing page
- Middleware now resolves cleanly instead of failing on a missing Supabase helper

## Interface preview

![DuckQuote AI verification screenshot](./docs/images/verification-home.png)

## Run locally

```powershell
npm install
npm run build
npm run dev -- --hostname 127.0.0.1 --port 3032
```

Open [http://127.0.0.1:3032](http://127.0.0.1:3032).

## Environment

Use the placeholder values in [`.env.local.example`](./.env.local.example) for local setup.

## Limitations

- The current public snapshot still does not include the original end-to-end quoting flow
- The middleware helper is a safe pass-through stub because the original Supabase session layer is not present
- Live auth or document-generation features require source and credentials that are not verified here

## Repo docs

- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [REAL_STATS.md](./REAL_STATS.md)
