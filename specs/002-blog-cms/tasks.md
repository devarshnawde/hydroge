# Tasks: Blog CMS

## Phase 1 — Setup
- [X] T001 Remove static export; `next start`; redirects/headers in next.config.ts; .env.local + .env.example
- [X] T002 Supabase clients (server, browser, public) and middleware guard

## Phase 2 — Foundational
- [X] T003 SQL migration: tables, enum, triggers, RLS, `is_blog_admin()`, storage bucket + policies
- [X] T004 [P] Local DB harness scripts/test-db.sh + tests/db/rls.test.ts
- [X] T005 [P] Validation + slugify + sanitize modules with unit tests

## Phase 3 — US1 Admin publishing (P1)
- [X] T006 Service layer (authz + CRUD + publish/unpublish) with in-memory repo tests
- [X] T007 Server actions + revalidation
- [X] T008 Login page, admin layout guard, posts dashboard, editor (TipTap), delete confirm

## Phase 4 — US2 Public blog (P1)
- [X] T009 /blog list (category filter, pagination, unavailable/empty states), /blog/[slug] article, metadata, JSON-LD, sitemap, nav links

## Phase 5 — US3 Categories, images, SEO (P2)
- [X] T010 Category manager; image upload (cover + inline); SEO fields + preview

## Phase 6 — Verify
- [X] T011 typecheck, lint, unit + RLS tests, build, browser regression + blog/admin checks
