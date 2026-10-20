import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/ui";
import { getLegalPage, legalPages } from "@/content/legal";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getLegalPage((await params).slug);
  return p ? pageMeta(p.title, p.summary, `/legal/${p.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getLegalPage((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ label: "Legal" }, { label: p.title }]} title={p.title} lead={p.summary} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
          <div className="prose-sh">
            {p.sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className={i === 0 ? "mt-0!" : ""}>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            ))}
          </div>
          <nav aria-label="Legal pages">
            <ul className="space-y-2">
              {legalPages.map((l) => (
                <li key={l.slug}>{l.slug === p.slug ? <span className="font-semibold" aria-current="page">{l.title}</span> : <Link className="link" href={`/legal/${l.slug}/`}>{l.title}</Link>}</li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}
