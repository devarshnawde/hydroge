# Implementation Plan: Blog CMS

**Spec**: [spec.md](./spec.md) | **Date**: 2026-10-21

## Summary
Switch Next.js from static export to the default server output (Vercel) so the app can run server
actions, middleware and ISR. Supabase provides Postgres (posts, categories, admins), Auth (email +
password) and Storage (`blog-images`). TipTap editor produces HTML that is sanitised with
`sanitize-html` before storage and before render.

## Technical Context
Next.js 15.5 App Router · React 19.1 · `@supabase/ssr` 0.12 (cookie sessions) · `@supabase/supabase-js`
2.117 · TipTap 2.27 · sanitize-html 2.18 · Vitest; RLS tests run against a local Postgres 16 with
Supabase-compatible `auth`/`storage` stubs (`scripts/test-db.sh`).

## Constitution Check
I Evidence: no seeded fake articles — empty state until editors publish. II Every control works:
all admin buttons wired to server actions. III Honest integrations: if Supabase env/connection is
missing the blog says so. V Discoverable: per-post metadata, JSON-LD, sitemap. Static-export
constraint is amended: server output is required for CMS (documented, Complexity Tracking).

## Structure
```
supabase/migrations/20261021000000_blog_cms.sql
middleware.ts                       # session refresh + /admin guard
src/lib/supabase/{config,server,browser,public}.ts
src/lib/blog/{types,validation,sanitize,service,repo,queries,actions}.ts
src/app/blog/{page,[slug]/page}.tsx
src/app/admin/login/page.tsx
src/app/admin/(cms)/{layout,page,posts/new/page,posts/[id]/page,categories/page}.tsx
src/components/blog/{PostEditor,RichTextEditor,ImageUpload,PostRowActions,CategoryManager}.tsx
tests/{blog-validation,blog-service,blog-sanitize}.test.ts, tests/db/rls.test.ts
```

## Complexity Tracking
| Change | Why | Simpler alternative rejected |
|---|---|---|
| Drop `output: "export"` | CMS needs server actions, middleware, ISR | Client-only CMS would expose writes to browser-only checks and need redeploys for SEO pages |
