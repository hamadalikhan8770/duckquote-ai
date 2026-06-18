# DuckQuote AI

DuckQuote AI is a Next.js quoting app checkout with package metadata, middleware, environment templates, and configuration files present, but no tracked App Router pages, components, or feature modules were included in the current repository snapshot.

## Current status

- Repository state: partial Next.js setup
- Intended domain: quoting workflow application
- Build status from this checkout: Not verified yet
- Screenshot status: Screenshots not captured because no tracked app pages or UI source directories were present

## Verified files

- `package.json`
- `next.config.ts`
- `middleware.ts`
- `eslint.config.mjs`
- `components.json`
- `.env.local.example`

## Setup

```bash
npm install
npm run build
npm run start
```

The package metadata is intact, but runtime verification is Not verified yet because no tracked `app/`, `pages/`, or component source directories were present in the checkout.

## Environment

Use the provided placeholder file:

- [`.env.local.example`](./.env.local.example)

The tracked `.env.local` placeholder was removed during this cleanup so local secrets do not stay versioned.

## Known limitations

- No tracked App Router or pages source was available
- No real screenshots could be captured
- Existing README previously described a broader app than the current tracked checkout can prove

## Roadmap

- Restore tracked app pages and feature source
- Re-run build and route verification
- Capture real interface screenshots after the runnable app is restored

## Repo docs

- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- [REAL_STATS.md](./REAL_STATS.md)
