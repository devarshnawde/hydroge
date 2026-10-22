import type { ActionResult, BlogPost, PostStatus, PostWrite } from "./types";
import { isUuid, textLength, validateCategoryInput, validatePostInput } from "./validation";
import { sanitizePostHtml } from "./sanitize";

export interface DbError {
  code?: string;
  message: string;
}

/** Persistence boundary. The Supabase implementation runs every call as the signed-in user, so RLS applies. */
export interface BlogRepo {
  currentUserId(): Promise<string | null>;
  isAdmin(): Promise<boolean>;
  getPost(id: string): Promise<BlogPost | null>;
  insertPost(row: PostWrite & { status: PostStatus; published_at: string | null }): Promise<{ id?: string; error?: DbError }>;
  updatePost(id: string, patch: Partial<PostWrite & { status: PostStatus; published_at: string | null }>): Promise<{ error?: DbError }>;
  deletePost(id: string): Promise<{ error?: DbError }>;
  insertCategory(row: { name: string; slug: string; description: string | null }): Promise<{ id?: string; error?: DbError }>;
  updateCategory(id: string, row: { name: string; slug: string; description: string | null }): Promise<{ error?: DbError }>;
  deleteCategory(id: string): Promise<{ error?: DbError }>;
}

export type SaveIntent = "save" | "draft" | "publish";

export interface Saved {
  id: string;
  slug: string;
  status: PostStatus;
  /** paths whose cached HTML must be refreshed */
  paths: string[];
}

const fail = (error: string, fieldErrors?: Record<string, string>): ActionResult<never> => ({ ok: false, error, fieldErrors });

function dbFail(err: DbError, what: string): ActionResult<never> {
  if (err.code === "23505") return fail("That slug is already used.", { slug: `Another ${what} already uses this slug. Change it and save again.` });
  if (err.code === "42501" || /row-level security/i.test(err.message)) return fail("Your account is not allowed to make this change.");
  return fail(`Could not save the ${what}. ${err.message}`);
}

export async function requireAdmin(repo: BlogRepo): Promise<ActionResult<{ userId: string }>> {
  const userId = await repo.currentUserId();
  if (!userId) return fail("Your session has ended. Sign in again.");
  if (!(await repo.isAdmin())) return fail("Your account does not have editor access.");
  return { ok: true, data: { userId } };
}

export async function savePost(
  repo: BlogRepo,
  raw: Record<string, unknown>,
  opts: { id?: string; intent: SaveIntent; imagePrefix: string | null; now?: Date },
): Promise<ActionResult<Saved>> {
  const auth = await requireAdmin(repo);
  if (!auth.ok) return auth;

  let existing: BlogPost | null = null;
  if (opts.id) {
    if (!isUuid(opts.id)) return fail("This article no longer exists.");
    existing = await repo.getPost(opts.id);
    if (!existing) return fail("This article no longer exists.");
  }

  const nextStatus: PostStatus = opts.intent === "publish" ? "published" : opts.intent === "draft" ? "draft" : existing?.status ?? "draft";
  const v = validatePostInput(raw, { imagePrefix: opts.imagePrefix, publishing: nextStatus === "published" });
  if (!v.ok) return fail("Some fields need attention.", v.fieldErrors);

  const data = { ...v.data, content_html: sanitizePostHtml(v.data.content_html, opts.imagePrefix) };
  const published_at = nextStatus === "published" ? existing?.published_at ?? (opts.now ?? new Date()).toISOString() : existing?.published_at ?? null;
  const paths = ["/blog", `/blog/${data.slug}`];
  if (existing && existing.slug !== data.slug) paths.push(`/blog/${existing.slug}`);

  if (existing) {
    const { error } = await repo.updatePost(existing.id, { ...data, status: nextStatus, published_at });
    if (error) return dbFail(error, "article");
    return { ok: true, data: { id: existing.id, slug: data.slug, status: nextStatus, paths }, message: nextStatus === "published" ? (existing.status === "published" ? "Changes published." : "Article published.") : existing.status === "published" ? "Article unpublished and saved as a draft." : "Draft saved." };
  }
  const { id, error } = await repo.insertPost({ ...data, status: nextStatus, published_at });
  if (error || !id) return dbFail(error ?? { message: "No id returned." }, "article");
  return { ok: true, data: { id, slug: data.slug, status: nextStatus, paths }, message: nextStatus === "published" ? "Article published." : "Draft saved." };
}

export async function setPostStatus(repo: BlogRepo, id: string, status: PostStatus, now = new Date()): Promise<ActionResult<Saved>> {
  const auth = await requireAdmin(repo);
  if (!auth.ok) return auth;
  const post = isUuid(id) ? await repo.getPost(id) : null;
  if (!post) return fail("This article no longer exists.");
  if (status === "published" && textLength(post.content_html) < 50) return fail("Write at least a short paragraph before publishing.");
  const published_at = status === "published" ? post.published_at ?? now.toISOString() : post.published_at;
  const { error } = await repo.updatePost(id, { status, published_at });
  if (error) return dbFail(error, "article");
  return { ok: true, data: { id, slug: post.slug, status, paths: ["/blog", `/blog/${post.slug}`] }, message: status === "published" ? "Article published." : "Article unpublished." };
}

export async function deletePost(repo: BlogRepo, id: string): Promise<ActionResult<Saved>> {
  const auth = await requireAdmin(repo);
  if (!auth.ok) return auth;
  const post = isUuid(id) ? await repo.getPost(id) : null;
  if (!post) return fail("This article no longer exists.");
  const { error } = await repo.deletePost(id);
  if (error) return dbFail(error, "article");
  return { ok: true, data: { id, slug: post.slug, status: post.status, paths: ["/blog", `/blog/${post.slug}`] }, message: "Article deleted." };
}

export async function saveCategory(repo: BlogRepo, raw: Record<string, unknown>, id?: string): Promise<ActionResult<{ id: string }>> {
  const auth = await requireAdmin(repo);
  if (!auth.ok) return auth;
  const v = validateCategoryInput(raw);
  if (!v.ok) return fail("Some fields need attention.", v.fieldErrors);
  if (id) {
    if (!isUuid(id)) return fail("This category no longer exists.");
    const { error } = await repo.updateCategory(id, v.data);
    return error ? dbFail(error, "category") : { ok: true, data: { id }, message: "Category saved." };
  }
  const res = await repo.insertCategory(v.data);
  return res.error || !res.id ? dbFail(res.error ?? { message: "No id returned." }, "category") : { ok: true, data: { id: res.id }, message: "Category added." };
}

export async function deleteCategory(repo: BlogRepo, id: string): Promise<ActionResult<{ id: string }>> {
  const auth = await requireAdmin(repo);
  if (!auth.ok) return auth;
  if (!isUuid(id)) return fail("This category no longer exists.");
  const { error } = await repo.deleteCategory(id);
  return error ? dbFail(error, "category") : { ok: true, data: { id }, message: "Category deleted. Its articles are now uncategorised." };
}
