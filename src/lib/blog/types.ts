export type PostStatus = "draft" | "published";

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content_html: string;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  category_id: string | null;
  status: PostStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export type BlogPostWithCategory = BlogPost & { category: Pick<BlogCategory, "name" | "slug"> | null };

/** Columns an editor can write. */
export type PostWrite = Pick<
  BlogPost,
  "title" | "slug" | "excerpt" | "content_html" | "cover_image_url" | "cover_image_alt" | "category_id" | "seo_title" | "seo_description"
>;

export type ActionResult<T = undefined> = { ok: true; data: T; message?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };
