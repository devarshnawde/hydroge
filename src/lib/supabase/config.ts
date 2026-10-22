/** Public Supabase settings. The publishable key is designed to be public; access is enforced by RLS. */
export function getSupabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}

export const BLOG_BUCKET = "blog-images";

/** Public URL prefix for images in the blog bucket — the only image source the blog accepts. */
export function blogImagePrefix(): string | null {
  const env = getSupabaseEnv();
  return env ? `${env.url.replace(/\/$/, "")}/storage/v1/object/public/${BLOG_BUCKET}/` : null;
}
