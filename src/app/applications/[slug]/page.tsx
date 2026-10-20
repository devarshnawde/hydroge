import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, LinkRow, PageHero, Section, Tag } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { getSector, sectors } from "@/content/applications";
import { productMap } from "@/content/products";
import { crops } from "@/content/crops";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  return s ? pageMeta(s.name, s.summary, `/applications/${s.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSector((await params).slug);
  if (!s) notFound();
  const isAg = s.slug === "agriculture";
  return (
    <>
      <PageHero crumbs={[{ label: "Applications", href: "/applications/" }, { label: s.shortName }]} title={s.name} lead={s.summary}>
        <ButtonLink href={s.primaryCta.href}>{s.primaryCta.label}</ButtonLink>
        <ButtonLink href={`/products/?sector=${s.slug}`} variant="secondary">Products for {s.shortName.toLowerCase()}</ButtonLink>
      </PageHero>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="prose-sh">
            {s.intro.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <div>
            <p className="text-sm font-semibold text-basalt-500">Who this is for</p>
            <p className="mt-1 font-medium">{s.audience}</p>
          </div>
        </div>
      </Section>

      {isAg && (
        <Section tone="white" id="crops">
          <h2 className="text-[1.85rem] sm:text-[2.2rem]">Crop guides</h2>
          <p className="mt-2 max-w-2xl text-basalt-600">Timing, placement and a starting dose for each crop, with a link to the calculator set up for it.</p>
          <div className="mt-6 grid gap-x-10 md:grid-cols-2">
            {crops.map((c) => (
              <LinkRow key={c.slug} href={`/applications/agriculture/${c.slug}/`} title={c.group === "Practice" ? c.name : `Hydrogel for ${c.name.toLowerCase()}`} meta={<Tag tone={c.group === "Practice" ? "drip" : "vine"}>{c.group === "Practice" ? "Method" : c.group}</Tag>}>
                {c.summary}
              </LinkRow>
            ))}
          </div>
        </Section>
      )}

      <Section tone={isAg ? "plain" : "white"}>
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">{isAg ? "Methods and topics" : "Uses we support"}</h2>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-gel-300 bg-gel-300 sm:grid-cols-2 lg:grid-cols-3">
          {s.topics.map((t) => (
            <div key={t.title} className="bg-white p-5">
              <dt className="text-lg font-semibold [font-stretch:92%]">{t.title}</dt>
              <dd className="mt-1 text-basalt-600">{t.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone={isAg ? "white" : "plain"}>
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Recommended products</h2>
        <div className="mt-6 max-w-3xl">
          {s.products.map((slug) => (
            <LinkRow key={slug} href={`/products/${slug}/`} title={productMap[slug].name} meta={<Tag>{productMap[slug].grade}</Tag>}>
              {productMap[slug].summary}
            </LinkRow>
          ))}
        </div>
        <Link href={`/products/compare-sap/?products=${s.products.slice(0, 3).join(",")}`} className="link mt-5 inline-block font-semibold">
          Compare these products
        </Link>
      </Section>
      <CtaBand
        title={isAg ? "Want to see it on your own farm first?" : "Need a grade matched to your process?"}
        body={isAg ? "Request a field trial and Sarovar's team will plan a demonstration plot with you." : "Send your specification and volumes; we'll recommend a grade and send a qualification sample."}
        primary={isAg ? { label: "Request a field trial", href: "/contact/?type=field-trial" } : { label: "Start a bulk / OEM enquiry", href: `/products/bulk-oem-enquiry/?sector=${s.slug}` }}
        secondary={{ label: "Request a sample", href: `/products/request-sample/?product=${s.products[0]}` }}
      />
    </>
  );
}
