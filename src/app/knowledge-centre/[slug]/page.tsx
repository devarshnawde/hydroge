import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkRow, PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { articles, getArticle } from "@/content/articles";
import { productMap } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return a ? pageMeta(a.title, a.summary, `/knowledge-centre/${a.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, publisher: { "@type": "Organization", name: "Sarovar Nutrifert & Bio Organic Pvt. Ltd." } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre/" }, { label: a.title }]} title={a.title} lead={a.summary} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-semibold text-basalt-500">Contents</p>
            <ol className="mt-2 space-y-2 border-l border-gel-300 pl-4 text-[0.95rem]">
              {a.sections.map((s) => (
                <li key={s.id}><a className="text-basalt-700 hover:text-drip-700" href={`#${s.id}`}>{s.heading}</a></li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-basalt-500">{a.readingMinutes} min read</p>
          </nav>
          <article className="prose-sh">
            {a.sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id} className={i === 0 ? "mt-0!" : ""}>{s.heading}</h2>
                {s.body.map((p, j) => <p key={j}>{p}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
      </Section>
      <Section tone="white">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl">Related products</h2>
            <div className="mt-4">
              {a.related.products.map((p) => <LinkRow key={p} href={`/products/${p}/`} title={productMap[p].name}>{productMap[p].tagline}</LinkRow>)}
            </div>
          </div>
          <div>
            <h2 className="text-2xl">Keep reading</h2>
            <div className="mt-4">
              {a.related.articles.map((s) => {
                const r = getArticle(s)!;
                return <LinkRow key={s} href={`/knowledge-centre/${s}/`} title={r.title}>{r.summary}</LinkRow>;
              })}
            </div>
            <Link href="/knowledge-centre/glossary/" className="link mt-4 inline-block">Look up a term in the glossary</Link>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
