"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { blogImagePrefix } from "@/lib/supabase/config";
import { supabaseRepo } from "./repo";
import * as svc from "./service";
import type { ActionResult } from "./types";

async function repo() {
  return supabaseRepo(await createSupabaseServerClient());
}

function refresh(paths: string[]) {
  revalidateTag("blog");
  for (const p of new Set([...paths, "/sitemap.xml", "/admin"])) revalidatePath(p);
}

const formObject = (fd: FormData) => Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string"));

export async function savePostAction(fd: FormData): Promise<ActionResult<svc.Saved>> {
  const id = (fd.get("id") as string) || undefined;
  const intent = (fd.get("intent") as svc.SaveIntent) || "save";
  if (!["save", "draft", "publish"].includes(intent)) return { ok: false, error: "Unknown action." };
  const res = await svc.savePost(await repo(), formObject(fd), { id, intent, imagePrefix: blogImagePrefix() });
  if (res.ok) refresh(res.data.paths);
  return res;
}

export async function setPostStatusAction(id: string, status: "draft" | "published") {
  if (status !== "draft" && status !== "published") return { ok: false as const, error: "Unknown status." };
  const res = await svc.setPostStatus(await repo(), id, status);
  if (res.ok) refresh(res.data.paths);
  return res;
}

export async function deletePostAction(id: string) {
  const res = await svc.deletePost(await repo(), id);
  if (res.ok) refresh(res.data.paths);
  return res;
}

export async function saveCategoryAction(fd: FormData) {
  const id = (fd.get("id") as string) || undefined;
  const res = await svc.saveCategory(await repo(), formObject(fd), id);
  if (res.ok) refresh(["/blog"]);
  return res;
}

export async function deleteCategoryAction(id: string) {
  const res = await svc.deleteCategory(await repo(), id);
  if (res.ok) refresh(["/blog"]);
  return res;
}

export async function signOutAction() {
  const sb = await createSupabaseServerClient();
  await sb.auth.signOut();
  redirect("/admin/login/");
}
