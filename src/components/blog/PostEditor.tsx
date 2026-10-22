"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { RichTextEditor } from "./RichTextEditor";
import { uploadBlogImage } from "./upload";
import { deletePostAction, savePostAction } from "@/lib/blog/actions";
import { LIMITS, slugify } from "@/lib/blog/validation";
import type { BlogCategory, BlogPost } from "@/lib/blog/types";
import { Button, cx } from "@/components/ui";

type Fields = {
  title: string;
  slug: string;
  excerpt: string;
  content_html: string;
  cover_image_url: string;
  cover_image_alt: string;
  category_id: string;
  seo_title: string;
  seo_description: string;
};

const fromPost = (p?: BlogPost | null): Fields => ({
  title: p?.title ?? "",
  slug: p?.slug ?? "",
  excerpt: p?.excerpt ?? "",
  content_html: p?.content_html ?? "",
  cover_image_url: p?.cover_image_url ?? "",
  cover_image_alt: p?.cover_image_alt ?? "",
  category_id: p?.category_id ?? "",
  seo_title: p?.seo_title ?? "",
  seo_description: p?.seo_description ?? "",
});

export function PostEditor({ post, categories, siteUrl, flash }: { post?: BlogPost | null; categories: BlogCategory[]; siteUrl: string; flash?: string }) {
  const router = useRouter();
  const [f, setF] = useState<Fields>(fromPost(post));
  const [saved, setSaved] = useState<Fields>(fromPost(post));
  const [status, setStatus] = useState(post?.status ?? "draft");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<{ tone: "ok" | "error"; text: string } | null>(flash ? { tone: "ok", text: flash } : null);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [pending, start] = useTransition();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [coverBusy, setCoverBusy] = useState(false);
  const noticeRef = useRef<HTMLDivElement>(null);
  const dirty = JSON.stringify(f) !== JSON.stringify(saved);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (k: keyof Fields, v: string) => {
    setF((prev) => ({ ...prev, [k]: v, ...(k === "title" && !slugTouched ? { slug: slugify(v) } : {}) }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = (intent: "save" | "draft" | "publish") =>
    start(async () => {
      setNotice(null);
      const fd = new FormData();
      Object.entries(f).forEach(([k, v]) => fd.set(k, v));
      fd.set("intent", intent);
      if (post?.id) fd.set("id", post.id);
      const res = await savePostAction(fd);
      if (!res.ok) {
        setErrors(res.fieldErrors ?? {});
        setNotice({ tone: "error", text: res.error });
      } else {
        setErrors({});
        setStatus(res.data.status);
        const next = { ...f, slug: res.data.slug };
        setF(next);
        setSaved(next);
        setNotice({ tone: "ok", text: res.message ?? "Saved." });
        if (!post?.id) router.replace(`/admin/posts/${res.data.id}/?created=${res.data.status}`);
        else router.refresh();
      }
      requestAnimationFrame(() => noticeRef.current?.focus());
    });

  const remove = () =>
    start(async () => {
      if (!post?.id) return;
      const res = await deletePostAction(post.id);
      if (res.ok) {
        setSaved(f);
        router.replace("/admin/?deleted=1");
      } else setNotice({ tone: "error", text: res.error });
    });

  const onCover = async (file?: File) => {
    if (!file) return;
    setCoverBusy(true);
    const res = await uploadBlogImage(file);
    setCoverBusy(false);
    if ("error" in res) setErrors((e) => ({ ...e, cover_image_url: res.error }));
    else set("cover_image_url", res.url);
  };

  const err = (k: string) => (errors[k] ? <p className="field-error" id={`err-${k}`}>{errors[k]}</p> : null);
  const seoTitle = f.seo_title || f.title || "Article title";
  const seoDesc = f.seo_description || f.excerpt || "Add a short summary so search engines show a useful description.";

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit("save");
      }}
      className="grid gap-8 lg:grid-cols-[1fr_20rem]"
    >
      <div className="min-w-0 space-y-6">
        {notice && (
          <div ref={noticeRef} tabIndex={-1} role={notice.tone === "error" ? "alert" : "status"} className={cx("flex items-start gap-2.5 rounded-md border p-3 outline-none", notice.tone === "ok" ? "border-vine-100 bg-vine-50 text-vine-700" : "border-alert-600/40 bg-alert-50 text-alert-600")}>
            {notice.tone === "ok" ? <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden /> : <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />}
            <span className="font-medium">{notice.text}</span>
          </div>
        )}
        <div>
          <label htmlFor="title" className="field-label">Title</label>
          <input id="title" className="field text-lg font-semibold" value={f.title} maxLength={LIMITS.title[1]} aria-invalid={!!errors.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. How much hydrogel does a grape vine need?" />
          {err("title")}
        </div>
        <div>
          <label htmlFor="excerpt" className="field-label">Summary</label>
          <textarea id="excerpt" className="field min-h-20!" value={f.excerpt} maxLength={LIMITS.excerpt} aria-invalid={!!errors.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="One or two sentences shown on the blog list and in search results." />
          <p className="field-hint num">{f.excerpt.length} / {LIMITS.excerpt}</p>
          {err("excerpt")}
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="field-label mb-0!" id="content-label">Content</span>
            <div role="tablist" aria-label="Editor view" className="flex rounded-md border border-gel-300 bg-white p-0.5 text-sm font-semibold">
              {(["write", "preview"] as const).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cx("rounded px-3 py-1", tab === t ? "bg-basalt-800 text-white" : "text-basalt-700")}>
                  {t === "write" ? "Write" : "Preview"}
                </button>
              ))}
            </div>
          </div>
          <div hidden={tab !== "write"}>
            <RichTextEditor value={f.content_html} onChange={(v) => set("content_html", v)} invalid={!!errors.content_html} />
          </div>
          {tab === "preview" && (
            <div className="rounded-lg border border-gel-300 bg-white p-6">
              <h1 className="text-3xl">{f.title || "Untitled"}</h1>
              {f.excerpt && <p className="mt-2 text-lg text-basalt-600">{f.excerpt}</p>}
              {/* Preview of the editor's own schema-limited output; the server sanitises again on save and on render. */}
              <div className="prose-sh mt-6" dangerouslySetInnerHTML={{ __html: f.content_html || "<p><em>Nothing written yet.</em></p>" }} />
            </div>
          )}
          {err("content_html")}
        </div>

        <fieldset className="rounded-lg border border-gel-300 bg-white p-5">
          <legend className="px-1 font-semibold">Search engine listing</legend>
          <div className="mb-4 rounded-md bg-gel-50 p-4" aria-label="Search result preview">
            <p className="truncate text-sm text-basalt-500">{siteUrl.replace(/^https?:\/\//, "")}/blog/{f.slug || "your-article"}</p>
            <p className="truncate text-lg font-medium text-drip-700">{seoTitle}</p>
            <p className="line-clamp-2 text-sm text-basalt-600">{seoDesc}</p>
          </div>
          <div className="grid gap-4">
            <div>
              <label htmlFor="seo_title" className="field-label">SEO title</label>
              <input id="seo_title" className="field" value={f.seo_title} maxLength={LIMITS.seoTitle} placeholder={f.title || "Defaults to the article title"} onChange={(e) => set("seo_title", e.target.value)} />
              <p className={cx("field-hint num", f.seo_title.length > 60 && "text-granule-700!")}>{f.seo_title.length} / {LIMITS.seoTitle} — aim for under 60</p>
              {err("seo_title")}
            </div>
            <div>
              <label htmlFor="seo_description" className="field-label">SEO description</label>
              <textarea id="seo_description" className="field min-h-20!" value={f.seo_description} maxLength={LIMITS.seoDescription} placeholder={f.excerpt || "Defaults to the summary"} onChange={(e) => set("seo_description", e.target.value)} />
              <p className={cx("field-hint num", f.seo_description.length > 155 && "text-granule-700!")}>{f.seo_description.length} / {LIMITS.seoDescription} — aim for 120–155</p>
              {err("seo_description")}
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-lg border border-gel-300 bg-white p-5">
          <p className="text-sm text-basalt-500">Status</p>
          <p className="mt-0.5 flex items-center gap-2 text-lg font-bold [font-stretch:90%]">
            <span className={cx("size-2.5 rounded-full", status === "published" ? "bg-vine-600" : "bg-granule-500")} aria-hidden />
            {status === "published" ? "Published" : "Draft"}
            {dirty && <span className="text-sm font-medium text-granule-700">· unsaved changes</span>}
          </p>
          <div className="mt-4 grid gap-2">
            {status === "published" ? (
              <>
                <Button type="button" disabled={pending} onClick={() => submit("publish")}>{pending && <Loader2 className="size-4 animate-spin" aria-hidden />}Update article</Button>
                <Button type="button" variant="secondary" disabled={pending} onClick={() => submit("draft")}>Unpublish</Button>
                <Link href={`/blog/${saved.slug}/`} target="_blank" className="inline-flex items-center justify-center gap-1.5 py-2 text-sm font-semibold text-drip-700 hover:underline">View live article <ExternalLink className="size-3.5" aria-hidden /></Link>
              </>
            ) : (
              <>
                <Button type="button" disabled={pending} onClick={() => submit("publish")}>{pending && <Loader2 className="size-4 animate-spin" aria-hidden />}Publish</Button>
                <Button type="button" variant="secondary" disabled={pending} onClick={() => submit("draft")}>Save draft</Button>
              </>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-gel-300 bg-white p-5">
          <label htmlFor="slug" className="field-label">URL slug</label>
          <input id="slug" className="field" value={f.slug} maxLength={LIMITS.slug} aria-invalid={!!errors.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} onBlur={() => set("slug", slugify(f.slug || f.title))} />
          <p className="field-hint break-all">/blog/{f.slug || "…"}/</p>
          {err("slug")}
          <label htmlFor="category" className="field-label mt-4">Category</label>
          <select id="category" className="field" value={f.category_id} onChange={(e) => set("category_id", e.target.value)}>
            <option value="">Uncategorised</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Link href="/admin/categories/" className="mt-1.5 inline-block text-sm text-drip-700 hover:underline">Manage categories</Link>
        </div>

        <div className="rounded-lg border border-gel-300 bg-white p-5">
          <p className="field-label">Cover image</p>
          {f.cover_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={f.cover_image_url} alt={f.cover_image_alt || "Cover preview"} className="aspect-[16/9] w-full rounded-md object-cover" />
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center rounded-md border-2 border-dashed border-gel-300 text-sm text-basalt-500">No cover image</div>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-basalt-800/25 px-3 py-2 text-sm font-semibold hover:border-basalt-800">
              {coverBusy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ImagePlus className="size-4" aria-hidden />}
              {coverBusy ? "Uploading…" : f.cover_image_url ? "Replace" : "Upload"}
              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={(e) => onCover(e.target.files?.[0])} aria-label="Upload cover image" />
            </label>
            {f.cover_image_url && <button type="button" className="text-sm font-semibold text-alert-600 hover:underline" onClick={() => set("cover_image_url", "")}>Remove</button>}
          </div>
          {err("cover_image_url")}
          <label htmlFor="cover_alt" className="field-label mt-4">Cover description (alt text)</label>
          <input id="cover_alt" className="field" value={f.cover_image_alt} maxLength={LIMITS.alt} aria-invalid={!!errors.cover_image_alt} onChange={(e) => set("cover_image_alt", e.target.value)} />
          {err("cover_image_alt")}
        </div>

        {post?.id && (
          <div className="rounded-lg border border-alert-600/30 bg-white p-5">
            {!confirmDelete ? (
              <button type="button" className="inline-flex items-center gap-1.5 text-sm font-semibold text-alert-600 hover:underline" onClick={() => setConfirmDelete(true)}>
                <Trash2 className="size-4" aria-hidden /> Delete article
              </button>
            ) : (
              <div>
                <p className="font-semibold">Delete “{saved.title}” permanently?</p>
                <p className="mt-1 text-sm text-basalt-600">This cannot be undone. Unpublish instead if you may need it later.</p>
                <div className="mt-3 flex gap-3">
                  <button type="button" disabled={pending} className="rounded-md bg-alert-600 px-3 py-2 text-sm font-semibold text-white" onClick={remove}>Delete permanently</button>
                  <button type="button" className="text-sm font-semibold" onClick={() => setConfirmDelete(false)}>Keep it</button>
                </div>
              </div>
            )}
          </div>
        )}
      </aside>
    </form>
  );
}
