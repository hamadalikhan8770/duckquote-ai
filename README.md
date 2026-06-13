# DuctQuote AI

**Smart HVAC quoting for duct and sheet metal contractors.**

A premium SaaS web application for HVAC contractors, duct fabricators, and sheet metal workshops to create professional quotes, calculate material/labour/profit, manage customers, track jobs, and generate PDF quotes.

## Features

- Fast Quote Builder with live calculations
- Rectangular duct & flat sheet material calculators
- Professional PDF quote generator with company branding
- Customer database with quote history
- Job tracking (status, actual vs quoted cost)
- Dashboard with KPI cards and revenue/profit charts
- Reports with CSV export
- Company settings (logo, defaults, terms, bank details)
- AI Quote Assistant (Claude API, optional)
- Supabase auth with protected routes

## Tech Stack

Next.js 15 · TypeScript · Tailwind CSS v4 · shadcn/ui · Recharts · Supabase · Claude AI

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase credentials
```

### 3. Set up Supabase

1. Create a project at supabase.com
2. Run `supabase/schema.sql` in the SQL Editor
3. Copy your Project URL and Anon Key into `.env.local`

### 4. Run locally

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
