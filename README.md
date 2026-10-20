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
npm start         # serve out/ on http://localhost:3000
```

Requires Node 20+ (tested on Node 22).

## Configuration (`.env.local`, see `.env.example`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | URL that receives enquiry JSON (`contracts/enquiry.md`). **Unset = preview mode:** forms validate and show the exact enquiry text, but nothing is sent and the UI says so. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical URLs, `sitemap.xml`, `robots.txt`. |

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

`out/` is plain static files — host on any CDN (Netlify, Vercel static, S3 + CloudFront, Nginx).
`/aboutsarovar/` redirects to `/about/` with a meta refresh; add a server 301 if your host supports it.

### One-command deploys

- **Vercel**: import the repo (framework auto-detected as Next.js) or run `npx vercel --prod`.
- **Netlify**: import the repo — `netlify.toml` sets `npm run build` and publishes `out/`.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain in the host's environment settings.
