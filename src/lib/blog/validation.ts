import type { PostWrite } from "./types";

export const LIMITS = { title: [3, 160], slug: 100, excerpt: 300, seoTitle: 70, seoDescription: 170, alt: 200, content: 200_000, categoryName: [2, 60], categoryDescription: 300 } as const;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** "Hydrogel for Grapes — 2026!" → "hydrogel-for-grapes-2026" */
export function slugify(input: string, max: number = LIMITS.slug): string {
  return input
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
}

export const isUuid = (v: string) => UUID.test(v);

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const opt = (v: unknown) => str(v) || null;

/** Plain text length of HTML, used to stop publishing empty articles. */
export function textLength(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim().length;
}

export function validatePostInput(raw: Record<string, unknown>, opts: { imagePrefix: string | null; publishing: boolean }):
  | { ok: true; data: PostWrite }
  | { ok: false; fieldErrors: Record<string, string> } {
  const e: Record<string, string> = {};
  const title = str(raw.title);
  if (title.length < LIMITS.title[0] || title.length > LIMITS.title[1]) e.title = `Title must be ${LIMITS.title[0]}–${LIMITS.title[1]} characters.`;

  const slug = slugify(str(raw.slug) || title);
  if (!slug) e.slug = "Enter a slug using letters and numbers.";
  else if (!SLUG.test(slug)) e.slug = "Slug can use lowercase letters, numbers and hyphens.";

  const excerpt = opt(raw.excerpt);
  if (excerpt && excerpt.length > LIMITS.excerpt) e.excerpt = `Keep the summary under ${LIMITS.excerpt} characters.`;

  const content_html = typeof raw.content_html === "string" ? raw.content_html : "";
  if (content_html.length > LIMITS.content) e.content_html = "The article is too long.";
  if (opts.publishing && textLength(content_html) < 50) e.content_html = "Write at least a short paragraph before publishing.";

  const cover_image_url = opt(raw.cover_image_url);
  if (cover_image_url && (!opts.imagePrefix || !cover_image_url.startsWith(opts.imagePrefix))) e.cover_image_url = "Upload the cover image here instead of linking to another site.";
  const cover_image_alt = opt(raw.cover_image_alt);
  if (cover_image_alt && cover_image_alt.length > LIMITS.alt) e.cover_image_alt = `Keep alt text under ${LIMITS.alt} characters.`;
  if (opts.publishing && cover_image_url && !cover_image_alt) e.cover_image_alt = "Describe the cover image for screen readers and search engines.";

  const category_id = opt(raw.category_id);
  if (category_id && !isUuid(category_id)) e.category_id = "Choose a valid category.";

  const seo_title = opt(raw.seo_title);
  if (seo_title && seo_title.length > LIMITS.seoTitle) e.seo_title = `Keep the SEO title under ${LIMITS.seoTitle} characters.`;
  const seo_description = opt(raw.seo_description);
  if (seo_description && seo_description.length > LIMITS.seoDescription) e.seo_description = `Keep the SEO description under ${LIMITS.seoDescription} characters.`;

  if (Object.keys(e).length) return { ok: false, fieldErrors: e };
  return { ok: true, data: { title, slug, excerpt, content_html, cover_image_url, cover_image_alt, category_id, seo_title, seo_description } };
}

export function validateCategoryInput(raw: Record<string, unknown>):
  | { ok: true; data: { name: string; slug: string; description: string | null } }
  | { ok: false; fieldErrors: Record<string, string> } {
  const e: Record<string, string> = {};
  const name = str(raw.name);
  if (name.length < LIMITS.categoryName[0] || name.length > LIMITS.categoryName[1]) e.name = `Name must be ${LIMITS.categoryName[0]}–${LIMITS.categoryName[1]} characters.`;
  const slug = slugify(str(raw.slug) || name, 80);
  if (!slug) e.slug = "Enter a slug using letters and numbers.";
  const description = opt(raw.description);
  if (description && description.length > LIMITS.categoryDescription) e.description = `Keep the description under ${LIMITS.categoryDescription} characters.`;
  if (Object.keys(e).length) return { ok: false, fieldErrors: e };
  return { ok: true, data: { name, slug, description } };
}
