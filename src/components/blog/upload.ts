"use client";
import { getSupabaseBrowserClient } from "@/lib/supabase/browser";
import { BLOG_BUCKET } from "@/lib/supabase/config";

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function checkImageFile(file: File): string | null {
  if (!(IMAGE_TYPES as readonly string[]).includes(file.type)) return "Use a JPEG, PNG, WebP or GIF image.";
  if (file.size > MAX_IMAGE_BYTES) return `This image is ${(file.size / 1048576).toFixed(1)} MB. Use one under 5 MB.`;
  return null;
}

/** Uploads into the blog bucket as the signed-in admin; storage policies reject anyone else. */
export async function uploadBlogImage(file: File): Promise<{ url: string } | { error: string }> {
  const problem = checkImageFile(file);
  if (problem) return { error: problem };
  const sb = getSupabaseBrowserClient();
  if (!sb) return { error: "Image uploads are not configured." };
  const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const d = new Date();
  const path = `posts/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(BLOG_BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });
  if (error) return { error: /row-level|unauthori|403/i.test(error.message) ? "Your account is not allowed to upload images." : `Upload failed: ${error.message}` };
  return { url: sb.storage.from(BLOG_BUCKET).getPublicUrl(path).data.publicUrl };
}
