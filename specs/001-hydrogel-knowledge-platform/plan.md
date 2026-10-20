# Implementation Plan: Sarovar Hydrogel Knowledge & Solutions Platform

**Branch**: `001-hydrogel-knowledge-platform` | **Date**: 2026-10-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-hydrogel-knowledge-platform/spec.md`

## Summary

A statically pre-rendered, content-led B2B/B2C website for Sarovar Hydrogel that routes four
audiences (farmers, dealers, OEM/industrial buyers, researchers) from education to a qualified
enquiry. Core interactive tools: dosage calculator, product selector, comparison table,
document request, dealer region lookup, site search and a single typed enquiry system with an
honest, configurable submission adapter.

## Technical Context

**Language/Version**: TypeScript 5.9 (strict), Node 22

**Primary Dependencies**: Next.js 15.5 (App Router, `output: "export"`), React 19.1,
Tailwind CSS 4.1, lucide-react (icons). Fonts via `next/font/google` (self-hosted at build).

**Storage**: None. Content in typed TS modules under `src/content/`. Enquiries POST to an
optional `NEXT_PUBLIC_ENQUIRY_ENDPOINT`; otherwise preview mode (no transmission).

**Testing**: Vitest for pure logic (calculator, validation, selector, search). Playwright
(dev-only, run outside package deps) for browser screenshots and a link crawl.

**Target Platform**: Any static host / CDN; evergreen browsers; mobile-first (360px+).

**Project Type**: Static web application (frontend only).

**Performance Goals**: Static HTML per route; no client JS on pure content beyond layout chrome.

**Constraints**: No secrets client-side; no fabricated data; works without JS for content.

**Scale/Scope**: ~70 routes generated from content data.

## Constitution Check

| Principle | How the design complies | Status |
|---|---|---|
| I. Evidence before claims | Spec values flagged "indicative"; `pending` content blocks for videos, certificates, trials, dealers | PASS |
| II. Every control works | All CTAs are links with query params into the enquiry form; crawl test in quickstart | PASS |
| III. Honest integrations | `submitEnquiry()` adapter → preview result when endpoint unset | PASS |
| IV. Audience-first | Home audience router; every pillar ends with audience CTAs | PASS |
| V. Discoverable & accessible | Static export, per-route metadata, sitemap.ts/robots.ts, semantic landmarks, focus styles | PASS |
| VI. Content as data | `src/content/*` modules feed pages, search and sitemap | PASS |

Post-design re-check: PASS (no violations; Complexity Tracking empty).

## Project Structure

### Documentation (this feature)

```text
specs/001-hydrogel-knowledge-platform/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/enquiry.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/                      # routes (App Router), sitemap.ts, robots.ts, not-found.tsx
│   ├── about/…               # pillar + 6 sub-pages (+ /aboutsarovar alias)
│   ├── products/[slug]/      # 5 product pages
│   ├── products/{technical-data-sheets,certificates-of-analysis,safety-data-sheets,
│   │             compare-sap,request-sample,bulk-oem-enquiry}/
│   ├── applications/[slug]/  # 5 sectors
│   ├── applications/agriculture/[crop]/
│   ├── knowledge-centre/[slug]/ + glossary/ + faqs/ + selection-guide/ + research-papers/
│   ├── research/ videos/ partners/(find-a-dealer|apply) contact/ legal/[slug]/
├── components/
│   ├── layout/               # Header, MegaMenu, MobileNav, Footer, Breadcrumbs, PageHero
│   ├── ui/                   # Button, Card, Badge, Section, Accordion, Pending, Notice
│   ├── illustrations/        # SoilCrossSection, HydrogelCycle (inline SVG)
│   └── tools/                # EnquiryForm, DosageCalculator, ProductSelector, CompareTable,
│                             # DocumentLibrary, DealerFinder, SiteSearch, GlossaryList, VideoLibrary
├── content/                  # site, navigation, products, applications, crops, articles,
│                             # glossary, faqs, documents, videos, dosage, regions, legal
└── lib/                      # calculator, validation, enquiry, selector, search, seo
tests/                        # vitest unit tests
```

**Structure Decision**: Single Next.js project; routes generated from content via
`generateStaticParams`. Client components only where interaction is needed.

## Complexity Tracking

None.
