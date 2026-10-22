import "server-only";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { BlogCategory, BlogPost, BlogPostWithCategory } from "./types";

export const PAGE_SIZE = 9;
const LIST_COLUMNS = "id,title,slug,excerpt,cover_image_url,cover_image_alt,published_at,updated_at,status,category:blog_categories(name,slug)";

type Result<T> = { ok: true; data: T } | { ok: false };

/** Public reads use the anonymous client, so RLS only ever returns published posts. */
export async function listPublishedPosts(opts: { categorySlug?: string; page?: number } = {}): Promise<
  Result<{ posts: BlogPostWithCategory[]; total: number; category: BlogCategory | null }>
> {
  const sb = createSupabasePublicClient();
  if (!sb) return { ok: false };
  try {
    let category: BlogCategory | null = null;
    if (opts.categorySlug) {
      const { data } = await sb.from("blog_categories").select("id,name,slug,description").eq("slug", opts.categorySlug).maybeSingle();
      category = (data as BlogCategory | null) ?? null;
      if (!category) return { ok: true, data: { posts: [], total: 0, category: null } };
    }
    const page = Math.max(1, opts.page ?? 1);
    let q = sb.from("blog_posts").select(LIST_COLUMNS, { count: "exact" }).eq("status", "published").lte("published_at", new Date().toISOString());
    if (category) q = q.eq("category_id", category.id);
    const { data, count, error } = await q.order("published_at", { ascending: false }).range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
    if (error) return { ok: false };
    return { ok: true, data: { posts: (data ?? []) as unknown as BlogPostWithCategory[], total: count ?? 0, category } };
  } catch {
    return { ok: false };
  }
}

export async function getPublishedPost(slug: string): Promise<Result<BlogPostWithCategory | null>> {
  const sb = createSupabasePublicClient();
  if (!sb) return { ok: false };
  try {
    const { data, error } = await sb
      .from("blog_posts")
      .select("*,category:blog_categories(name,slug)")
      .eq("slug", slug)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .maybeSingle();
    if (error) return { ok: false };
    return { ok: true, data: (data as unknown as BlogPostWithCategory | null) ?? null };
  } catch {
    return { ok: false };
  }
}

export async function listCategoriesPublic(): Promise<BlogCategory[]> {
  const sb = createSupabasePublicClient();
  if (!sb) return [];
  try {
    const { data } = await sb.from("blog_categories").select("id,name,slug,description").order("name");
    return (data ?? []) as BlogCategory[];
  } catch {
    return [];
  }
}

export async function listPublishedSlugs(): Promise<{ slug: string; updated_at: string }[]> {
  const sb = createSupabasePublicClient();
  if (!sb) return [];
  try {
    const { data } = await sb.from("blog_posts").select("slug,updated_at").eq("status", "published").lte("published_at", new Date().toISOString()).limit(1000);
    return (data ?? []) as { slug: string; updated_at: string }[];
  } catch {
    return [];
  }
}

/* ── Admin reads (signed-in session; RLS shows drafts only to admins) ── */

export async function getAdminContext() {
  const sb = await createSupabaseServerClient();
  const { data } = await sb.auth.getUser();
  if (!data.user) return { sb, user: null, isAdmin: false };
  const { data: isAdmin } = await sb.rpc("is_blog_admin");
  return { sb, user: data.user, isAdmin: isAdmin === true };
}

export async function adminListPosts(status?: "draft" | "published", search?: string) {
  const sb = await createSupabaseServerClient();
  let q = sb.from("blog_posts").select(LIST_COLUMNS).order("updated_at", { ascending: false }).limit(200);
  if (status) q = q.eq("status", status);
  if (search) q = q.ilike("title", `%${search.replace(/[%_]/g, "")}%`);
  const { data, error } = await q;
  return { posts: (data ?? []) as unknown as BlogPostWithCategory[], error: error?.message };
}

export async function adminGetPost(id: string) {
  const sb = await createSupabaseServerClient();
  const { data } = await sb.from("blog_posts").select("*").eq("id", id).maybeSingle();
  return (data as BlogPost | null) ?? null;
}

export async function adminListCategories() {
  const sb = await createSupabaseServerClient();
  const { data } = await sb.from("blog_categories").select("id,name,slug,description").order("name");
  return (data ?? []) as BlogCategory[];
}
