import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, FileText } from "lucide-react";
import { ButtonLink, IndicativeNote, PageHero, Section, Tag } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { getProduct, products, SPEC_NOTE } from "@/content/products";
import { sectors } from "@/content/applications";
import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMeta(`${p.name} — ${p.shortName}`, p.summary, `/products/${p.slug}/`);
}

const docNames = { TDS: "Technical Data Sheet", COA: "Certificate of Analysis", SDS: "Safety Data Sheet" } as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const productSectors = sectors.filter((s) => p.sectors.includes(s.slug));
  const enquiryHref = p.enquiryType === "bulk-oem" ? `/products/bulk-oem-enquiry/?product=${p.slug}` : `/contact/?type=${p.enquiryType}&product=${p.slug}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.summary,
    category: "Super absorbent polymer",
    url: new URL(`/products/${p.slug}/`, site.url).toString(),
    image: new URL("/og-default.png", site.url).toString(),
    brand: { "@type": "Brand", name: site.brand },
    manufacturer: { "@type": "Organization", name: site.legalName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <PageHero
        crumbs={[{ label: "Products", href: "/products/" }, { label: p.name }]}
        title={p.name}
        lead={p.tagline}
        aside={
          <dl className="grid grid-cols-2 gap-4 rounded-lg border border-gel-300 bg-white p-5 text-[0.95rem] lg:grid-cols-1">
            <div><dt className="text-basalt-500">Chemistry</dt><dd className="font-semibold">{p.chemistry}</dd></div>
            <div><dt className="text-basalt-500">Grade</dt><dd className="font-semibold">{p.grade}</dd></div>
            <div><dt className="text-basalt-500">Forms</dt><dd className="font-semibold">{p.forms.join(", ")}</dd></div>
            <div><dt className="text-basalt-500">Biodegradable</dt><dd className="font-semibold">{p.biodegradable}</dd></div>
          </dl>
        }
      >
        <ButtonLink href={`/products/request-sample/?product=${p.slug}`}>Request a sample</ButtonLink>
        <ButtonLink href={enquiryHref} variant="secondary">
          {p.enquiryType === "bulk-oem" ? "Bulk & OEM enquiry" : p.enquiryType === "quote" ? "Get a quotation" : "Ask a technical question"}
        </ButtonLink>
      </PageHero>

      <nav aria-label="On this page" className="sticky top-16 z-20 border-b border-gel-200 bg-gel-100/95 backdrop-blur lg:top-[4.5rem]">
        <ul className="wrap flex gap-5 overflow-x-auto py-3 text-[0.95rem] font-semibold">
          {[["overview", "Overview"], ["specifications", "Specifications"], ["applications", "Applications"], ["usage", "How to use"], ["documents", "Documents"]].map(([id, l]) => (
            <li key={id} className="shrink-0"><a href={`#${id}`} className="text-basalt-700 hover:text-drip-700">{l}</a></li>
          ))}
        </ul>
      </nav>

      <Section id="overview">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div className="prose-sh">
            <h2 className="mt-0!">Overview</h2>
            {p.overview.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <div>
            <h3 className="text-lg">Key points</h3>
            <ul className="mt-3 space-y-3">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5"><Check aria-hidden className="mt-1 size-4 shrink-0 text-vine-600" />{h}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {productSectors.map((s) => (
                <Link key={s.slug} href={`/applications/${s.slug}/`}><Tag tone="drip">{s.shortName}</Tag></Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="specifications" tone="white">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Specifications</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Indicative specifications for {p.name}</caption>
            <tbody>
              {p.specs.map((s) => (
                <tr key={s.label} className="border-b border-gel-200 align-top first:border-t-2 first:border-t-basalt-800">
                  <th scope="row" className="w-1/2 py-3.5 pr-4 font-semibold text-basalt-700">{s.label}</th>
                  <td className="py-3.5">
                    <span className="num font-semibold text-basalt-900">{s.value}</span>
                    {s.note && <span className="block text-sm text-basalt-500">{s.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="space-y-4">
            <IndicativeNote>{SPEC_NOTE}</IndicativeNote>
            <Link href={`/products/compare-sap/?products=${p.slug}`} className="link font-semibold">Compare with other products</Link>
          </div>
        </div>
      </Section>

      <Section id="applications">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Applications</h2>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-gel-300 bg-gel-300 sm:grid-cols-2">
          {p.applications.map((a) => (
            <div key={a.title} className="bg-white p-5">
              <dt className="text-lg font-semibold [font-stretch:92%]">{a.title}</dt>
              <dd className="mt-1 text-basalt-600">{a.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="usage" tone="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">How to use it</h2>
            <ol className="mt-6 space-y-4">
              {p.usage.map((u, i) => (
                <li key={i} className="flex gap-4">
                  <span className="num flex size-8 shrink-0 items-center justify-center rounded-full bg-drip-50 font-bold text-drip-700">{i + 1}</span>
                  <span className="pt-1">{u}</span>
                </li>
              ))}
            </ol>
            {p.sectors.includes("agriculture") && (
              <ButtonLink href="/knowledge-centre/selection-guide/#calculator" variant="secondary" className="mt-6">Estimate quantity for your farm</ButtonLink>
            )}
          </div>
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">Good to know</h2>
            <ul className="mt-6 space-y-3 text-basalt-700">
              {p.considerations.map((c) => (
                <li key={c} className="border-l-2 border-granule-500 pl-4">{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="documents">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Documents</h2>
        <p className="mt-2 text-basalt-600">Shared for the grade you are evaluating. A Certificate of Analysis accompanies every batch.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {p.documents.map((d) => (
            <li key={d}>
              <Link href={`/contact/?type=technical&product=${p.slug}&documents=${d}`} className="flex h-full items-start gap-3 rounded-lg border border-gel-300 bg-white p-4 hover:border-drip-600">
                <FileText aria-hidden className="mt-0.5 size-5 shrink-0 text-drip-600" />
                <span><span className="block font-semibold">{docNames[d]}</span><span className="text-sm text-drip-700">Request {d === "COA" ? "CoA" : d}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand
        title={`Evaluating ${p.name.toLowerCase()}?`}
        body="Send your application and target values. We'll recommend a grade and arrange a sample with its documents."
        primary={{ label: "Request a sample", href: `/products/request-sample/?product=${p.slug}` }}
        secondary={{ label: "Ask a technical question", href: `/contact/?type=technical&product=${p.slug}` }}
      />
    </>
  );
}
