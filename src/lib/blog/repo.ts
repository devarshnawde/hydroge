import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { BlogRepo } from "./service";
import type { BlogPost } from "./types";

/** Supabase-backed repo. Uses the user's session, so Postgres RLS is the final authority. */
export function supabaseRepo(sb: SupabaseClient): BlogRepo {
  return {
    async currentUserId() {
      const { data } = await sb.auth.getUser();
      return data.user?.id ?? null;
    },
    async isAdmin() {
      const { data, error } = await sb.rpc("is_blog_admin");
      return !error && data === true;
    },
    async getPost(id) {
      const { data } = await sb.from("blog_posts").select("*").eq("id", id).maybeSingle();
      return (data as BlogPost | null) ?? null;
    },
    async insertPost(row) {
      const { data, error } = await sb.from("blog_posts").insert(row).select("id").single();
      return { id: data?.id, error: error ?? undefined };
    },
    async updatePost(id, patch) {
      const { error, count } = await sb.from("blog_posts").update(patch, { count: "exact" }).eq("id", id);
      if (!error && count === 0) return { error: { code: "42501", message: "No rows updated" } };
      return { error: error ?? undefined };
    },
    async deletePost(id) {
      const { error, count } = await sb.from("blog_posts").delete({ count: "exact" }).eq("id", id);
      if (!error && count === 0) return { error: { code: "42501", message: "No rows deleted" } };
      return { error: error ?? undefined };
    },
    async insertCategory(row) {
      const { data, error } = await sb.from("blog_categories").insert(row).select("id").single();
      return { id: data?.id, error: error ?? undefined };
    },
    async updateCategory(id, row) {
      const { error } = await sb.from("blog_categories").update(row).eq("id", id);
      return { error: error ?? undefined };
    },
    async deleteCategory(id) {
      const { error } = await sb.from("blog_categories").delete().eq("id", id);
      return { error: error ?? undefined };
    },
  };
}
