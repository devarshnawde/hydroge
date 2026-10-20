# Research & Decisions

External web research was **not available** in this session (web access disabled for the
account). Decisions below rest on the brief, established B2B manufacturing / agri-input site
conventions, and general SAP chemistry knowledge.

## D1 — Framework: Next.js static export
- **Decision**: Next.js 15.5 App Router with `output: "export"`.
- **Rationale**: The strategy's first goal is search visibility; every route must ship as
  pre-rendered HTML with its own metadata. Static export keeps hosting trivial (any CDN) and
  needs no server. React matches the team's skills.
- **Alternatives**: Vite SPA (poor SEO without SSR); Astro (excellent for content but a new
  stack for the team).

## D2 — Content model in TypeScript modules
- **Decision**: Typed modules in `src/content/`.
- **Rationale**: No CMS exists; types keep content consistent; the same data feeds pages,
  search index and sitemap. A CMS can replace the modules later behind the same types.

## D3 — Enquiry submission
- **Decision**: One `EnquiryForm` driven by per-type field configs; `submitEnquiry()` POSTs JSON
  to `NEXT_PUBLIC_ENQUIRY_ENDPOINT` when set (e.g. a form service or CRM webhook), otherwise
  returns `{ status: "preview" }`.
- **Rationale**: Honest fallback (Constitution III); one integration point for the client.

## D4 — Dosage calculator model
- **Decision**: Per-use profiles with either an area rate (kg/acre range) or a per-plant rate
  (g/plant range), multiplied by a soil-texture factor (light 1.2, medium 1.0, heavy/black
  cotton 0.8). Units: acre, hectare, guntha (common in Maharashtra land records).
- **Rationale**: Mirrors how agri-hydrogel guidance is usually given in India (per acre for
  field crops, per plant/pit for orchards and plantations). Rates are indicative and isolated in
  `src/content/dosage.ts` for Sarovar's agronomists to replace.

## D5 — Visual direction
- **Decision**: "Field laboratory" — warm paper background, deep basalt-green ink, a water-teal
  accent and a soil-ochre secondary; Archivo (semi-condensed headings), Source Sans 3 (body),
  JetBrains Mono (spec values). Inline SVG technical illustrations (soil cross-section, absorb/
  release cycle) instead of stock photos, since no photography was supplied.
- **Rationale**: Credible to technical buyers, approachable for farmers, regionally grounded
  (Nashik's black basalt soils, vineyards). Avoids generic green-leaf agri templates.

## D6 — Search
- **Decision**: Client-side index built from content modules; dialog opened by header button or
  "/" key; arrow-key navigation.
- **Rationale**: ~70 routes — a static in-memory index is instant and needs no service.

## D7 — Videos
- **Decision**: Click-to-load `youtube-nocookie.com` embeds from `src/content/videos.ts`.
- **Rationale**: Privacy and performance; existing YouTube video IDs were not supplied, so the
  library ships with a pending state.
