import Link from "next/link";
import { FilePlus2 } from "lucide-react";
import { adminListPosts } from "@/lib/blog/queries";
import { PostRowActions } from "@/components/blog/PostRowActions";
import { ButtonLink, cx } from "@/components/ui";

export const metadata = { title: "Articles" };

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—");

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const status = sp.status === "draft" || sp.status === "published" ? sp.status : undefined;
  const q = (sp.q ?? "").slice(0, 80);
  const { posts, error } = await adminListPosts(status, q || undefined);
  const tabs = [
    { label: "All", value: undefined },
    { label: "Drafts", value: "draft" },
    { label: "Published", value: "published" },
  ] as const;
  const href = (s?: string) => `/admin/?${new URLSearchParams({ ...(s ? { status: s } : {}), ...(q ? { q } : {}) })}`;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl">Articles</h1>
          <p className="mt-1 text-basalt-600">Write, publish and manage blog articles. Published changes appear on the site within seconds.</p>
        </div>
        <ButtonLink href="/admin/posts/new/"><FilePlus2 className="size-4" aria-hidden /> New article</ButtonLink>
      </div>
      {sp.deleted && <p role="status" className="mt-6 rounded-md border border-vine-100 bg-vine-50 p-3 font-medium text-vine-700">Article deleted.</p>}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Filter articles" className="flex gap-1">
          {tabs.map((t) => (
            <Link key={t.label} href={href(t.value)} aria-current={status === t.value ? "page" : undefined} className={cx("rounded-md px-3 py-1.5 text-[0.95rem] font-semibold", status === t.value ? "bg-basalt-800 text-white" : "text-basalt-700 hover:bg-gel-200")}>
              {t.label}
            </Link>
          ))}
        </nav>
        <form role="search" className="flex gap-2" action="/admin/">
          {status && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">Search titles</label>
          <input id="q" name="q" defaultValue={q} placeholder="Search titles" className="field h-10! min-h-0! w-56" />
          <button className="rounded-md border border-basalt-800/25 px-3 text-sm font-semibold">Search</button>
        </form>
      </div>
      {error && <p role="alert" className="mt-6 rounded-md bg-alert-50 p-3 text-alert-600">Could not load articles: {error}</p>}
      {!error && posts.length === 0 ? (
        <div className="mt-6 rounded-lg border-2 border-dashed border-gel-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold">{q || status ? "No articles match this filter." : "No articles yet."}</p>
          <p className="mt-1 text-basalt-600">{q || status ? "Clear the filter or search for another title." : "Write the first one — it stays a draft until you publish it."}</p>
          <ButtonLink href={q || status ? "/admin/" : "/admin/posts/new/"} variant="secondary" className="mt-5">{q || status ? "Show all articles" : "Write an article"}</ButtonLink>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-gel-300 bg-white">
          <table className="w-full min-w-[42rem] text-left text-[0.95rem]">
            <thead className="border-b border-gel-300 text-sm text-basalt-500">
              <tr><th className="p-3 font-semibold">Title</th><th className="p-3 font-semibold">Status</th><th className="p-3 font-semibold">Category</th><th className="p-3 font-semibold">Updated</th><th className="p-3 font-semibold"><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-gel-200 last:border-0 align-top">
                  <td className="p-3">
                    <Link href={`/admin/posts/${p.id}/`} className="font-semibold text-basalt-900 hover:text-drip-700 hover:underline">{p.title}</Link>
                    <p className="text-sm text-basalt-500">/blog/{p.slug}/</p>
                  </td>
                  <td className="p-3">
                    <span className={cx("inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-sm font-semibold", p.status === "published" ? "bg-vine-50 text-vine-700" : "bg-granule-50 text-granule-700")}>
                      {p.status === "published" ? "Published" : "Draft"}
                    </span>
                    {p.status === "published" && <p className="mt-1 text-sm text-basalt-500">{fmt(p.published_at)}</p>}
                  </td>
                  <td className="p-3 text-basalt-700">{p.category?.name ?? "—"}</td>
                  <td className="p-3 text-basalt-700">{fmt(p.updated_at)}</td>
                  <td className="p-3"><PostRowActions id={p.id} slug={p.slug} title={p.title} status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
