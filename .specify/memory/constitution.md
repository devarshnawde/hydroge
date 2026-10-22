<!--
Sync Impact Report
- Version change: 1.0.0 → 1.1.0 (2026-10-21): Technical Constraints amended — static export
  replaced by server runtime for the blog CMS; added RLS-first authorisation rule.
- Previous: template → 1.0.0 (initial ratification)
- Principles added: I. Evidence Before Claims; II. Every Control Works; III. Honest Integrations;
  IV. Audience-First Journeys; V. Discoverable & Accessible by Default; VI. Content as Data
- Sections added: Technical Constraints; Quality Gates
- Templates requiring updates: none (plan/spec/tasks templates read this file at runtime) ✅
- Follow-up TODOs: none
-->

# Sarovar Hydrogel Web Platform Constitution

## Core Principles

### I. Evidence Before Claims (NON-NEGOTIABLE)

The site represents a manufacturer of agricultural and industrial polymers, so every technical,
legacy or performance claim affects buyer trust and regulatory exposure.

- The UI MUST NOT show invented metrics, testimonials, certifications, dealer names, trial results,
  awards or customer logos.
- Values that describe a polymer class in general (e.g. typical absorption ranges) MUST be labelled
  as indicative and MUST defer to the batch Technical Data Sheet.
- Content the client must supply (videos, certificates, trial data, dealer list) MUST be modelled
  in data files and shown with an explicit "awaiting verified content" state, never faked.

### II. Every Control Works

- Every visible link, button, tab, filter, form and menu MUST perform a real action or navigation.
- Forms MUST validate on the client, explain errors in plain language and confirm success.
- No dead "#" links; no buttons without behaviour.

### III. Honest Integrations

- With no backend configured, form submission MUST say plainly that the enquiry was not
  transmitted and offer a copyable summary. It MUST NOT show a fake "sent" message.
- A real endpoint is enabled only by configuration (`NEXT_PUBLIC_ENQUIRY_ENDPOINT`); no secrets
  ship in client code.

### IV. Audience-First Journeys

Four audiences drive the information architecture: farmers & growers, dealers & distributors,
manufacturers/OEM buyers, and researchers/institutions. Every pillar page MUST give each relevant
audience a clear next action (calculate, compare, request a document, enquire, apply).

### V. Discoverable & Accessible by Default

- Every route MUST pre-render to static HTML with a unique title, description and canonical path.
- Semantic landmarks, visible focus, keyboard-operable menus/dialogs, WCAG AA text contrast and
  usable layouts from 360px to desktop are required.

### VI. Content as Data

Products, applications, crops, articles, documents, videos and dosage guidance live in typed
content modules so the client's team can correct facts without touching layout code.

## Technical Constraints

- Next.js (App Router) on a server runtime (Vercel). Marketing pages stay statically pre-rendered;
  server features (middleware, server actions, ISR) are used only where content changes at runtime
  (blog CMS, admin).
- Authorisation is enforced in Postgres RLS and storage policies, never only in the UI.
  Privileged credentials (service-role keys, DB passwords) are never shipped to the client.
- TypeScript strict mode; Tailwind CSS v4 design tokens; lucide icon set only (no emoji as icons).
- Minimal dependencies; each new package needs a stated reason in plan.md.

## Quality Gates

A change is complete only when `npm run typecheck`, `npm run lint`, `npm run test` and
`npm run build` pass and the primary journeys have been exercised in a browser at desktop and
mobile widths.

## Governance

This constitution overrides convenience. Amendments require an entry in the Sync Impact Report,
a semantic version bump (MAJOR for removed/redefined principles, MINOR for added principles,
PATCH for wording), and a check that existing specs still comply.

**Version**: 1.1.0 | **Ratified**: 2026-10-20 | **Last Amended**: 2026-10-21
