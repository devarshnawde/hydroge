import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, PageHero, Pending, Section } from "@/components/ui";
import { aboutPages, getAboutPage } from "@/content/about";
import { aboutLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return aboutPages.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getAboutPage((await params).slug);
  return p ? pageMeta(p.title, p.lead, `/about/${p.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getAboutPage((await params).slug);
  if (!p) notFound();
  const pendingAction = p.slug === "recognition" ? { label: "Request certificate copies", href: "/contact/?type=technical" } : { label: "Contact us", href: "/contact/" };
  return (
    <>
      <PageHero crumbs={[{ label: "About", href: "/about/" }, { label: p.title }]} title={p.title} lead={p.lead} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
          <div>
            {p.slug === "our-journey" && (
              <ol className="mb-10 border-l-2 border-drip-600 pl-6">
                <li className="relative">
                  <span aria-hidden className="absolute -left-[1.95rem] top-1.5 size-3.5 rounded-full border-2 border-drip-600 bg-white" />
                  <p className="num text-3xl font-bold [font-stretch:85%]">{site.since}</p>
                  <p className="mt-1 text-basalt-700">Sarovar Hydrogel brand introduced to growers from Nashik.</p>
                </li>
              </ol>
            )}
            <div className="prose-sh">
              {p.sections.map((s, i) => (
                <section key={s.heading}>
                  <h2 className={i === 0 ? "mt-0!" : ""}>{s.heading}</h2>
                  {s.body.map((b, j) => <p key={j}>{b}</p>)}
                  {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                </section>
              ))}
            </div>
            {p.pending && (
              <div className="mt-10">
                <Pending title={p.pending.title} action={<ButtonLink variant="secondary" href={pendingAction.href}>{pendingAction.label}</ButtonLink>}>
                  {p.pending.body}
                </Pending>
              </div>
            )}
          </div>
          <nav aria-label="About Sarovar">
            <p className="text-sm font-semibold text-basalt-500">About Sarovar</p>
            <ul className="mt-2 space-y-2">
              {aboutLinks.map((l) => (
                <li key={l.href}>
                  {l.href === `/about/${p.slug}/` ? <span aria-current="page" className="font-semibold">{l.label}</span> : <Link className="link" href={l.href}>{l.label}</Link>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}
