import Link from "next/link";
import { PageHero, Pending, Section, cx } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { PostCard } from "@/components/blog/PostCard";
import { listCategoriesPublic, listPublishedPosts, PAGE_SIZE } from "@/lib/blog/queries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Blog — hydrogel news and farming guidance", "Articles from Sarovar Hydrogel on water-saving farming, hydrogel use by crop, field results and company news.", "/blog/");

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const categorySlug = sp.category?.slice(0, 80);
  const [res, categories] = await Promise.all([listPublishedPosts({ categorySlug, page }), listCategoriesPublic()]);
  const qs = (p: number) => `/blog/?${new URLSearchParams({ ...(categorySlug ? { category: categorySlug } : {}), ...(p > 1 ? { page: String(p) } : {}) })}`;

  return (
    <>
      <PageHero crumbs={[{ label: "Blog" }]} title="Blog" lead="Water-saving farming, hydrogel use by crop, field results and news from Sarovar." />
      <Section>
        {categories.length > 0 && (
          <nav aria-label="Blog categories" className="mb-8 flex flex-wrap gap-2">
            <Link href="/blog/" aria-current={!categorySlug ? "page" : undefined} className={cx("rounded-md border px-3 py-1.5 font-medium", !categorySlug ? "border-basalt-800 bg-basalt-800 text-white" : "border-gel-300 bg-white hover:border-basalt-500")}>All articles</Link>
            {categories.map((c) => (
              <Link key={c.id} href={`/blog/?category=${c.slug}`} aria-current={categorySlug === c.slug ? "page" : undefined} className={cx("rounded-md border px-3 py-1.5 font-medium", categorySlug === c.slug ? "border-basalt-800 bg-basalt-800 text-white" : "border-gel-300 bg-white hover:border-basalt-500")}>
                {c.name}
              </Link>
            ))}
          </nav>
        )}
        {!res.ok ? (
          <Pending title="Articles can't be loaded right now">The blog service is not reachable at the moment. The rest of the site works as usual — try again in a few minutes.</Pending>
        ) : res.data.posts.length === 0 ? (
          <Pending title={categorySlug ? "No articles in this category yet" : "The first articles are on their way"}>
            {categorySlug ? <>Try <Link className="link" href="/blog/">all articles</Link>, or browse the <Link className="link" href="/knowledge-centre/">Knowledge Centre</Link>.</> : <>Meanwhile, the <Link className="link" href="/knowledge-centre/">Knowledge Centre</Link> explains how hydrogel works and how to use it.</>}
          </Pending>
        ) : (
          <>
            {res.data.category?.description && <p className="mb-6 max-w-2xl text-basalt-600">{res.data.category.description}</p>}
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {res.data.posts.map((p) => <PostCard key={p.id} p={p} />)}
            </ul>
            {res.data.total > PAGE_SIZE && (
              <nav aria-label="Pages" className="mt-10 flex items-center justify-between gap-4">
                {page > 1 ? <Link className="link font-semibold" href={qs(page - 1)}>Newer articles</Link> : <span />}
                <span className="text-sm text-basalt-500 num">Page {page} of {Math.ceil(res.data.total / PAGE_SIZE)}</span>
                {page * PAGE_SIZE < res.data.total ? <Link className="link font-semibold" href={qs(page + 1)}>Older articles</Link> : <span />}
              </nav>
            )}
          </>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
