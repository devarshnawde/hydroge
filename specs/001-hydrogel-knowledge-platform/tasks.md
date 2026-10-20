---
description: "Task list for the Sarovar Hydrogel Knowledge & Solutions Platform"
---

# Tasks: Sarovar Hydrogel Knowledge & Solutions Platform

**Input**: Design documents from `/specs/001-hydrogel-knowledge-platform/`

**Tests**: Unit tests for pure logic (calculator, validation, selector, search) because these
encode business-facing numbers and rules; browser validation per quickstart.md.

## Phase 1: Setup

- [X] T001 Create package.json, tsconfig.json, next.config.ts (`output: "export"`, `trailingSlash`), postcss.config.mjs, eslint.config.mjs, vitest.config.ts
- [X] T002 [P] Create .gitignore, .env.example (`NEXT_PUBLIC_ENQUIRY_ENDPOINT`), README.md

## Phase 2: Foundational (blocks all stories)

- [X] T003 Design tokens, fonts and base styles in src/app/globals.css and src/app/layout.tsx
- [X] T004 [P] Content types in src/content/types.ts; site config in src/content/site.ts; navigation in src/content/navigation.ts
- [X] T005 [P] UI primitives in src/components/ui/ (Button, Badge, Section, Card, Accordion, Pending, Notice, Icon map)
- [X] T006 Layout: src/components/layout/{Header,MegaMenu,MobileNav,Footer,Breadcrumbs,PageHero,CtaBand}.tsx
- [X] T007 [P] SEO helpers src/lib/seo.ts; src/app/sitemap.ts; src/app/robots.ts; src/app/not-found.tsx
- [X] T008 [P] Illustrations src/components/illustrations/{SoilCrossSection,HydrogelCycle}.tsx

## Phase 3: US1 — Farmer estimates hydrogel and enquires (P1) 🎯 MVP

**Independent test**: quickstart scenario 1.

- [X] T009 [P] [US1] Dosage profiles src/content/dosage.ts; crops src/content/crops.ts
- [X] T010 [P] [US1] Calculator logic src/lib/calculator.ts + tests/calculator.test.ts
- [X] T011 [P] [US1] Validation src/lib/validation.ts + tests/validation.test.ts
- [X] T012 [US1] Enquiry types src/content/enquiry.ts; adapter src/lib/enquiry.ts
- [X] T013 [US1] EnquiryForm src/components/tools/EnquiryForm.tsx (URL prefill, errors, preview/sent/error states)
- [X] T014 [US1] DosageCalculator src/components/tools/DosageCalculator.tsx
- [X] T015 [US1] Home page src/app/page.tsx (hero, audience router, products, cycle, crops, legacy, knowledge, docs, CTA)
- [X] T016 [US1] Contact page src/app/contact/page.tsx; selection guide page src/app/knowledge-centre/selection-guide/page.tsx
- [X] T017 [US1] Applications: src/app/applications/page.tsx, [slug]/page.tsx, agriculture/[crop]/page.tsx; content src/content/applications.ts

## Phase 4: US2 — Buyer selects and compares a grade (P1)

- [X] T018 [P] [US2] Products content src/content/products.ts; documents src/content/documents.ts
- [X] T019 [US2] Catalogue with sector filter src/app/products/page.tsx + src/components/tools/ProductCatalogue.tsx
- [X] T020 [US2] Product detail src/app/products/[slug]/page.tsx
- [X] T021 [US2] CompareTable src/components/tools/CompareTable.tsx; src/app/products/compare-sap/page.tsx
- [X] T022 [US2] Selector logic src/lib/selector.ts + tests/selector.test.ts; ProductSelector component
- [X] T023 [US2] Request-sample and bulk-oem-enquiry pages

## Phase 5: US3 — Learn SAP science (P2)

- [X] T024 [P] [US3] Articles src/content/articles.ts; glossary src/content/glossary.ts; FAQs src/content/faqs.ts
- [X] T025 [US3] Knowledge Centre index, article template with TOC, glossary (live filter), FAQs (accordion), research papers page

## Phase 6: US4 — Dealer applies to partner (P2)

- [X] T026 [P] [US4] Regions src/content/regions.ts; dealers (empty) src/content/dealers.ts
- [X] T027 [US4] Partners pillar, find-a-dealer (DealerFinder), apply page

## Phase 7: US5 — Site search (P2)

- [X] T028 [US5] Search index src/lib/search.ts + tests/search.test.ts; SiteSearch dialog with "/" shortcut

## Phase 8: US6 — Documents (P3)

- [X] T029 [US6] DocumentLibrary component + TDS/CoA/SDS pages

## Phase 9: Remaining sitemap & polish

- [X] T030 [P] About pillar + 6 sub-pages + /aboutsarovar alias
- [X] T031 [P] Research pillar; Videos library (VideoLibrary, pending state)
- [X] T032 [P] Legal pages src/app/legal/[slug]/page.tsx (draft, for counsel review)
- [X] T033 Typecheck, lint, unit tests, production build
- [X] T034 Browser QA desktop + 360px; automated internal-link crawl of out/
- [ ] T035 Copy to client folder, install and build there

## Dependencies & Execution Order

Setup → Foundational → US1 (MVP) → US2 → US3/US4/US5 in parallel → US6 → Polish.
US1 depends on T012–T013 (enquiry system) which US2/US4/US6 reuse.

## Parallel Example: US1

T009, T010, T011 touch separate files and can run together; T013 and T014 follow.

## Implementation Strategy

MVP = Phases 1–3 (home, calculator, contact, applications). Then add catalogue/compare (US2),
then content depth (US3), partners (US4), search (US5), documents (US6), and remaining sitemap.
