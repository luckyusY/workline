# Workline

Jobs, scholarships and hiring in Rwanda. Built with Next.js (App Router, Cache Components), MongoDB (Mongoose) and Cloudinary.

## Features

- **Jobs**: search and filter by keyword, category, location (Kigali and districts) and job type; detail pages with JobPosting structured data for search engines.
- **Scholarships**: filter by study level, funding and country, sorted by closing date.
- **Post a job**: employers submit vacancies (with logo upload to Cloudinary). Submissions wait for admin review.
- **Admin** (`/admin`): password-protected dashboard to publish, reject, feature, unpublish and delete listings, and to create jobs and scholarships directly.
- Sitemap, robots.txt, per-page metadata, mobile-friendly layout.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in the values (MongoDB URI, Cloudinary keys, an admin password and a long random `AUTH_SECRET`).
3. Optional: load demo listings (all organisations are fictional):
   ```bash
   npm run seed        # add demo data
   npm run seed:clear  # remove demo data
   ```
4. Run:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000. The admin area is at http://localhost:3000/admin.

## Deploying (Vercel)

Import the repository in Vercel and add the same environment variables as in `.env.local` (set `NEXT_PUBLIC_SITE_URL` to your real domain). In MongoDB Atlas, under Network Access, allow connections from your hosting provider (for Vercel, `0.0.0.0/0`).

## Project layout

- `src/app` – pages and routes
- `src/components` – UI components and forms
- `src/lib/data.ts` – cached database reads (tagged `jobs` / `scholarships`, refreshed when admins make changes)
- `src/lib/actions.ts` – server actions (submit, login, publish, delete…)
- `src/models` – Mongoose models
- `scripts/seed.mjs` – demo data
