# Sarovar Hydrogel — Knowledge & Solutions Platform (frontend)

Static Next.js site for Sarovar Hydrogel (Sarovar Nutrifert & Bio Organic Pvt. Ltd., Sarovar Agro Group, Nashik):
product catalogue, crop guides, Knowledge Centre, dosage calculator, product selector, comparison
guide, document requests, partner applications and a typed enquiry system.

Built with Spec Kit — see `specs/001-hydrogel-knowledge-platform/` (spec, plan, research, data model,
contracts, tasks) and `.specify/memory/constitution.md`.

## Run

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # typecheck + lint + unit tests + static build → out/
npm start         # run the production build on http://localhost:3000
npm run test:db   # RLS/storage policy tests against a throwaway local Postgres
```

Requires Node 20+ (tested on Node 22).

## Configuration (`.env.local`, see `.env.example`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | URL that receives enquiry JSON (`contracts/enquiry.md`). **Unset = preview mode:** forms validate and show the exact enquiry text, but nothing is sent and the UI says so. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, `sitemap.xml`, `robots.txt`. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (blog). |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key — public by design; access is enforced by RLS. |

## Blog CMS

- Public: `/blog/` (category filter, pagination) and `/blog/<slug>/` (SEO metadata, JSON-LD, sitemap).
- Editors: `/admin/` — sign in, write in the rich-text editor, upload images, save drafts,
  publish/unpublish/delete, manage categories and SEO fields. Changes appear on the site within
  seconds (on-demand revalidation; 5-minute ISR safety net) — no redeploy needed.
- Data, auth and images live in Supabase. One-time setup: **[supabase/SETUP.md](supabase/SETUP.md)**.
- Security: Postgres RLS + storage policies are the source of truth (tested in `tests/db/`);
  server actions check admin membership too; HTML is sanitised on save and on render; images are
  limited to the project bucket. No service-role key is used.

## Editing content

All copy and data live in `src/content/` — no layout code needed:

- `products.ts` — specs are **indicative class values**; replace with TDS values per grade.
- `dosage.ts` — calculator rates (**indicative**); have Sarovar's agronomists confirm.
- `crops.ts`, `applications.ts`, `articles.ts`, `glossary.ts`, `faqs.ts`, `about.ts`, `legal.ts`.
- `media.ts` — **client-supplied lists, currently empty**: `videos` (YouTube IDs), `dealers`,
  `certifications`, `fieldTrials`. Pages show an honest "being added" state until filled.
- `site.ts` — company facts and contact details (phone/email/address are empty; fill to show them).

Legal pages are drafts for counsel review.

## Deploy

Deploy on Vercel (Next.js server runtime — required by the blog CMS). `/aboutsarovar` 301-redirects to `/about/` via `next.config.ts`.

### One-command deploys

- **Vercel**: import the repo (framework auto-detected as Next.js) or run `npx vercel --prod`.
- **Netlify**: import the repo — the Next.js runtime is detected automatically.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain in the host's environment settings.
