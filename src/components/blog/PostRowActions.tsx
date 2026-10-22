"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deletePostAction, setPostStatusAction } from "@/lib/blog/actions";

export function PostRowActions({ id, slug, title, status }: { id: string; slug: string; title: string; status: "draft" | "published" }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) =>
    start(async () => {
      setError("");
      const res = await fn();
      if (!res.ok) setError(res.error ?? "Something went wrong.");
      setConfirm(false);
      router.refresh();
    });

  if (confirm)
    return (
      <div className="flex flex-wrap items-center gap-2 text-sm" role="group" aria-label={`Confirm deleting ${title}`}>
        <span className="font-semibold">Delete permanently?</span>
        <button type="button" disabled={pending} className="rounded bg-alert-600 px-2 py-1 font-semibold text-white" onClick={() => run(() => deletePostAction(id))}>Delete</button>
        <button type="button" className="font-semibold" onClick={() => setConfirm(false)}>Cancel</button>
      </div>
    );

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm font-semibold">
      <Link href={`/admin/posts/${id}/`} className="text-drip-700 hover:underline">Edit<span className="sr-only"> {title}</span></Link>
      {status === "published" && <Link href={`/blog/${slug}/`} target="_blank" className="text-drip-700 hover:underline">View<span className="sr-only"> {title}</span></Link>}
      <button type="button" disabled={pending} className="text-basalt-700 hover:underline disabled:opacity-50" onClick={() => run(() => setPostStatusAction(id, status === "published" ? "draft" : "published"))}>
        {pending ? "Working…" : status === "published" ? "Unpublish" : "Publish"}
        <span className="sr-only"> {title}</span>
      </button>
      <button type="button" className="text-alert-600 hover:underline" onClick={() => setConfirm(true)}>Delete<span className="sr-only"> {title}</span></button>
      {error && <p role="alert" className="w-full text-right font-medium text-alert-600">{error}</p>}
    </div>
  );
}
