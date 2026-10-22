# Feature Specification: Blog CMS

**Feature Branch**: `002-blog-cms` | **Created**: 2026-10-21 | **Status**: Ready for planning

**Input**: "Complete blog CMS: secure admin login, blog listing, article pages, rich-text editor, drafts,
create/edit/publish/unpublish/delete, image uploads, categories, slugs, SEO metadata. Use the existing
Supabase project (DB, auth, storage). Published content must appear without a redeploy."

## User Scenarios & Testing

### US1 — Admin writes and publishes an article (P1)
An authorised Sarovar editor signs in, writes an article in a rich-text editor with headings, lists,
links and images, saves it as a draft, previews it, and publishes it. It appears on `/blog` within
seconds, without a deployment.
- Given valid credentials of an admin, When they sign in, Then they reach the dashboard.
- Given a draft, When an anonymous visitor requests its URL, Then they get 404.
- Given a draft, When the admin publishes, Then `/blog` and `/blog/<slug>` show it.
- Given a published post, When unpublished, Then it disappears from public pages.

### US2 — Visitor reads articles (P1)
A visitor browses `/blog`, filters by category, opens an article with correct title, description,
Open Graph data and cover image.

### US3 — Admin manages categories, images and SEO (P2)
Create/rename/delete categories; upload cover and inline images (JPEG/PNG/WebP/GIF ≤ 5 MB);
edit slug, SEO title and description with length guidance.

### Edge cases
Duplicate slug → clear error; invalid slug → auto-normalised or rejected; non-admin signed-in user →
no write access at UI, server and database level; Supabase unreachable → public blog shows a calm
"articles unavailable" state, site keeps working; HTML injection in content → sanitised; external
image URLs → rejected.

## Requirements
- FR-001 Admin area under `/admin`, unreachable without a Supabase session; non-admins see "no access".
- FR-002 Authorisation enforced in server actions AND Postgres RLS AND storage policies.
- FR-003 Post fields: title, slug (unique), excerpt, rich content, cover image + alt, category,
  status (draft/published), published date, SEO title, SEO description.
- FR-004 Actions: create, edit, save draft, publish, unpublish, delete (with confirmation).
- FR-005 Public `/blog` list (category filter, pagination) and `/blog/<slug>` article with metadata
  and JSON-LD; sitemap includes published posts.
- FR-006 New/changed posts visible without redeploy (on-demand revalidation + short ISR window).
- FR-007 Content HTML sanitised server-side on save and on render; images limited to the project bucket.
- FR-008 Existing pages, design and enquiry flows unchanged.

## Success Criteria
- SC-001 Anonymous clients cannot read drafts or write any blog table/bucket (verified against Postgres).
- SC-002 Publish → visible on `/blog` without deployment.
- SC-003 All existing routes still build and pass existing browser checks.

## Assumptions
- Admins are created in the Supabase dashboard and granted access by one SQL insert; public sign-up off.
- No service-role key is needed: all writes run as the signed-in admin under RLS.
- English content only (site-level auto-translation still applies).
