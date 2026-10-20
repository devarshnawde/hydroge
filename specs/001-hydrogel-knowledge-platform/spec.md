# Feature Specification: Sarovar Hydrogel Knowledge & Solutions Platform

**Feature Branch**: `001-hydrogel-knowledge-platform`

**Created**: 2026-10-20

**Status**: Draft (ready for planning)

**Input**: Client brief — a full sitemap for Sarovar Agro Group, Nashik (Sarovar Nutrifert & Bio
Organic Pvt. Ltd.) covering About, Products (5 SAP lines + TDS/CoA/SDS, comparison, sample and
bulk/OEM enquiry), Applications & Industries (agriculture by crop, forestry/landscaping, cold
chain, industrial, hygiene), SAP & Hydrogel Knowledge Centre (incl. selection guide &
calculator), Research & Field Evidence, Videos, Dealers/Distributors/OEM partners, Contact &
Technical Support, and Legal. Add-on strategy: become India's most discoverable, trusted and
technically authoritative agricultural SAP brand; the site is "an Agricultural Hydrogel Knowledge
& Solutions Platform" connecting education, farming guidance, product selection, demonstrations,
documentation and dealer enquiries; legacy positioning "since 2016" only where evidence supports it.

## Problem & Intent

Buyers of hydrogel in India range from smallholder farmers to hygiene-product manufacturers.
They need to (a) understand what SAP is and whether it suits them, (b) choose the right grade,
(c) get documentation, and (d) reach Sarovar or a dealer. Today Sarovar's 2016-era brand
equity is not converted into search visibility or qualified enquiries. The platform's job is to
turn education into enquiries while staying technically credible.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Farmer estimates hydrogel need and enquires (Priority: P1)

A grape or pomegranate grower in Maharashtra lands on the home page or a crop page, learns how
hydrogel helps in the root zone, uses the calculator to estimate quantity for their area/soil/
method, and sends a quote or field-trial request prefilled with that estimate.

**Why this priority**: Agriculture is the client's core legacy market and the strategic focus.

**Independent Test**: From `/`, reach the calculator in one click, compute an estimate, press
"Request a quote for this quantity" and see the enquiry form prefilled.

**Acceptance Scenarios**:

1. **Given** the calculator, **When** the user selects crop, area 2 acres, sandy soil, drip
   method, **Then** a quantity range in kg is shown with the formula and an "indicative" note.
2. **Given** an invalid area (0, negative, empty), **When** calculating, **Then** an inline error
   explains the valid range and no result is shown.
3. **Given** a result, **When** the user clicks the enquiry CTA, **Then** the contact form opens
   on "Product samples & quotations" with the crop, area and estimate in the message.

### User Story 2 — Buyer selects and compares a product grade (Priority: P1)

An OEM buyer (cold chain, hygiene, industrial) or agri-input dealer browses the catalogue,
filters by application, compares the five SAP lines, opens a product page with specs and
documents, and requests a sample or bulk/OEM quote.

**Independent Test**: Filter `/products` by "Industrial", open Sodium Polyacrylate, view
specifications, request its SDS, submit a bulk enquiry.

**Acceptance Scenarios**:

1. **Given** the catalogue, **When** a filter is applied, **Then** only matching products are
   listed and the active filter is visible and clearable.
2. **Given** the comparison guide, **When** the user picks 2–3 products, **Then** a side-by-side
   table shows the same attributes in aligned rows.
3. **Given** a product page, **When** "Request a sample" is clicked, **Then** the sample form opens
   with that product preselected.

### User Story 3 — Visitor learns SAP science (Priority: P2)

A researcher, student or agronomist reads Knowledge Centre articles (what SAP is, how hydrogel
works, Na vs K polyacrylate, synthetic vs starch-based, crosslinking, water conditions), the
glossary and FAQs, and finds related products.

**Acceptance Scenarios**:

1. **Given** an article, **Then** it has a table of contents, readable typography and links to
   related products and articles.
2. **Given** the glossary, **When** the user types a term, **Then** entries filter live, with an
   empty state when nothing matches.

### User Story 4 — Dealer/distributor applies to partner (Priority: P2)

A dealer finds the partners page, understands partnership types, checks whether a dealer exists
for their state, and submits a partner application.

**Acceptance Scenarios**:

1. **Given** the dealer finder, **When** a state is chosen with no published dealers, **Then** an
   honest empty state offers to route the request to Sarovar with the state prefilled.
2. **Given** the application form, **When** required fields are missing, **Then** each shows an
   error and focus moves to the first invalid field.

### User Story 5 — Anyone finds anything fast (Priority: P2)

From any page the user opens site search (button or "/" key), types "pomegranate" or "SDS",
and jumps to the right page using keyboard or pointer.

### User Story 6 — Request technical documents (Priority: P3)

A procurement user browses the TDS/CoA/SDS libraries, filtered by product, and requests a
document (documents are released on request; no files are fabricated).

### Edge Cases

- No enquiry endpoint configured → submission shows "Preview mode — not sent" with copyable
  summary; never a fake success.
- Endpoint configured but fails/timeouts → error message, inputs preserved, retry possible.
- Unknown route → branded 404 with search and key links.
- Client content not yet supplied (videos, certificates, trials, dealers) → explicit pending
  state with the related enquiry action.
- Very small screens (360px) and long German-length labels → no horizontal scroll.
- JavaScript disabled → all content pages still render (static HTML); tools degrade to text.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST provide every route in the client sitemap (About ×6, Products ×5 +
  6 supporting, Applications ×5 with agricultural crop sub-pages, Knowledge Centre, Research,
  Videos, Partners, Contact, Legal) with a consistent layout.
- **FR-002**: Global navigation MUST expose all pillars with a desktop mega-menu and a mobile
  drawer, both keyboard operable; breadcrumbs on every inner page.
- **FR-003**: The product catalogue MUST support filtering by application sector and show
  polymer type, forms, primary uses and document availability per product.
- **FR-004**: Each product page MUST show overview, indicative specifications, applications,
  handling/usage guidance, documents and enquiry actions for that product.
- **FR-005**: A comparison guide MUST let users compare 2–3 products across identical attributes.
- **FR-006**: A dosage calculator MUST estimate hydrogel quantity from crop/use, area + unit,
  soil texture and application method, display the formula and assumptions, validate inputs,
  and hand off to an enquiry with the estimate prefilled.
- **FR-007**: A product selection guide MUST recommend a product line from 2–3 questions.
- **FR-008**: A single enquiry system MUST cover: general, technical consultation, samples &
  quotations, bulk/OEM, field trial, dealer/distributor/OEM/institutional partnership, and
  support/feedback — each with type-specific fields, client-side validation, consent checkbox,
  and honest submission handling (Principle III).
- **FR-009**: Enquiry type and product/crop context MUST be preselectable from links (URL
  parameters) so every CTA lands on the right form state.
- **FR-010**: Document libraries (TDS, CoA, SDS) MUST list documents per product with a request
  action; filters by product.
- **FR-011**: Knowledge Centre MUST include long-form articles, a searchable glossary, FAQs
  (accessible accordion), and the selection guide & calculator.
- **FR-012**: Site search MUST index pages, products, applications, crops and articles and be
  operable by keyboard.
- **FR-013**: Videos page MUST support category filtering and privacy-friendly click-to-load
  YouTube embeds from a data file; with no videos supplied it shows a pending state.
- **FR-014**: Each page MUST have unique metadata; the build MUST emit a sitemap.xml and robots.txt.
- **FR-015**: Legacy messaging ("since 2016") MUST appear only as the client-stated fact, with
  further milestones shown only when dated evidence is supplied.

### Key Entities

- **Product**: slug, name, chemistry, grade, forms, sectors, indicative specs, applications,
  usage guidance, documents.
- **Application / Sector**: slug, name, audience, sub-topics, recommended products.
- **Crop**: slug, name, water-stress context, application timing/method, dosage profile.
- **Article**: slug, title, summary, sections, related products/articles.
- **Document**: type (TDS/CoA/SDS), product, availability.
- **Enquiry**: type, contact details, organisation, location, type-specific fields, consent.
- **Dosage profile**: per-use base rate range, soil multipliers, method multipliers.

## Success Criteria *(mandatory)*

- **SC-001**: A farmer reaches a quantity estimate from the home page in ≤ 2 clicks and ≤ 60 s.
- **SC-002**: Every CTA on product, application and crop pages lands on a correctly preselected
  form (0 dead links found by an automated crawl).
- **SC-003**: All routes render static HTML with unique titles; 100% of routes in the sitemap.
- **SC-004**: No horizontal scrolling at 360px; all interactive controls reachable by keyboard.
- **SC-005**: No fabricated metrics, testimonials, certificates or dealer data anywhere.

## Assumptions

- Brand: "Sarovar Hydrogel" by Sarovar Nutrifert & Bio Organic Pvt. Ltd. (Sarovar Agro Group),
  Nashik, Maharashtra; brand promoted since 2016 (client-stated).
- No backend, CMS or analytics exists; the build is frontend-only with a configurable enquiry
  endpoint. No online sales, so "Shipping & Returns" is omitted until sales are enabled.
- The `/aboutsarovar/` path in the brief is treated as an alias of `/about/`.
- Specification values and dosage rates are indicative polymer-class/industry guidance labelled
  as such until Sarovar supplies TDS values and its own recommended rates.
- English-only for v1; Hindi & Marathi are planned (videos page acknowledges them).
- Real company phone/email/address are not in the brief; contact details are configuration.
