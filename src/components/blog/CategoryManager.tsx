"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteCategoryAction, saveCategoryAction } from "@/lib/blog/actions";
import type { BlogCategory } from "@/lib/blog/types";
import { slugify } from "@/lib/blog/validation";
import { Button } from "@/components/ui";

function CategoryForm({ c, onDone }: { c?: BlogCategory; onDone: (msg: string) => void }) {
  const [name, setName] = useState(c?.name ?? "");
  const [slug, setSlug] = useState(c?.slug ?? "");
  const [description, setDescription] = useState(c?.description ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const id = c?.id ?? "new";
  return (
    <form
      noValidate
      className="grid gap-3 sm:grid-cols-[1fr_1fr_1.5fr_auto] sm:items-start"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const fd = new FormData();
          fd.set("name", name);
          fd.set("slug", slug || slugify(name));
          fd.set("description", description);
          if (c) fd.set("id", c.id);
          const res = await saveCategoryAction(fd);
          if (!res.ok) {
            setErrors(res.fieldErrors ?? {});
            setError(res.fieldErrors ? "" : res.error);
          } else {
            setErrors({});
            setError("");
            if (!c) { setName(""); setSlug(""); setDescription(""); }
            onDone(res.message ?? "Saved.");
          }
        });
      }}
    >
      <div>
        <label htmlFor={`cn-${id}`} className="field-label">Name</label>
        <input id={`cn-${id}`} className="field" value={name} onChange={(e) => { setName(e.target.value); if (!c) setSlug(slugify(e.target.value, 80)); }} aria-invalid={!!errors.name} />
        {errors.name && <p className="field-error">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor={`cs-${id}`} className="field-label">Slug</label>
        <input id={`cs-${id}`} className="field" value={slug} onChange={(e) => setSlug(e.target.value)} aria-invalid={!!errors.slug} />
        {errors.slug && <p className="field-error">{errors.slug}</p>}
      </div>
      <div>
        <label htmlFor={`cd-${id}`} className="field-label">Description</label>
        <input id={`cd-${id}`} className="field" value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!errors.description} />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>
      <Button type="submit" disabled={pending} className="sm:mt-7">{c ? "Save" : "Add category"}</Button>
      {error && <p role="alert" className="field-error sm:col-span-4">{error}</p>}
    </form>
  );
}

export function CategoryManager({ categories }: { categories: BlogCategory[] }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const done = (m: string) => { setMsg(m); router.refresh(); };
  return (
    <div className="mt-8 space-y-8">
      {msg && <p role="status" className="rounded-md border border-vine-100 bg-vine-50 p-3 font-medium text-vine-700">{msg}</p>}
      <section className="rounded-lg border border-gel-300 bg-white p-5">
        <h2 className="mb-4 text-xl">Add a category</h2>
        <CategoryForm onDone={done} />
      </section>
      <section>
        <h2 className="mb-4 text-xl">Existing categories</h2>
        {categories.length === 0 ? (
          <p className="rounded-lg border-2 border-dashed border-gel-300 bg-white p-6 text-basalt-600">No categories yet. Add one above, e.g. “Crop guides” or “Company news”.</p>
        ) : (
          <ul className="space-y-4">
            {categories.map((c) => (
              <li key={c.id} className="rounded-lg border border-gel-300 bg-white p-5">
                <CategoryForm c={c} onDone={done} />
                <div className="mt-3 text-sm">
                  {confirm === c.id ? (
                    <span className="flex flex-wrap items-center gap-3">
                      <span className="font-semibold">Delete “{c.name}”? Its articles stay, uncategorised.</span>
                      <button type="button" disabled={pending} className="rounded bg-alert-600 px-2 py-1 font-semibold text-white" onClick={() => start(async () => { const r = await deleteCategoryAction(c.id); setConfirm(null); done(r.ok ? r.message ?? "Deleted." : r.error); })}>Delete</button>
                      <button type="button" className="font-semibold" onClick={() => setConfirm(null)}>Cancel</button>
                    </span>
                  ) : (
                    <button type="button" className="font-semibold text-alert-600 hover:underline" onClick={() => setConfirm(c.id)}>Delete category</button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
