import Link from "next/link";
import { ArrowUpRight, Building2, FlaskConical, Handshake, Tractor } from "lucide-react";
import { SoilCrossSection } from "@/components/illustrations/SoilCrossSection";
import { HydrogelCycle } from "@/components/illustrations/HydrogelCycle";
import { ButtonLink, LinkRow, Section, SectionHeading, Tag } from "@/components/ui";
import { products } from "@/content/products";
import { crops } from "@/content/crops";
import { articles } from "@/content/articles";
import { docTypes } from "@/content/media";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const homeTitle = "Agricultural Hydrogel & Super Absorbent Polymer Manufacturer in India | Sarovar Hydrogel, Nashik";
export const metadata = {
  ...pageMeta(homeTitle, site.description, "/"),
  title: { absolute: homeTitle },
};

const audiences = [
  {
    icon: Tractor,
    title: "Farmers & growers",
    body: "Work out how much hydrogel your crop needs and where to place it.",
    links: [
      { label: "Dosage calculator", href: "/knowledge-centre/selection-guide/#calculator" },
      { label: "Crop guides", href: "/applications/agriculture/" },
    ],
  },
  {
    icon: Handshake,
    title: "Dealers & distributors",
    body: "Stock Sarovar Hydrogel for your district or industrial customers.",
    links: [
      { label: "Apply to partner", href: "/partners/apply/?partnerType=agri-dealer" },
      { label: "Find a dealer", href: "/partners/find-a-dealer/" },
    ],
  },
  {
    icon: Building2,
    title: "Manufacturers & OEM buyers",
    body: "Specify SAP for hygiene, cold-chain and industrial products.",
    links: [
      { label: "Compare grades", href: "/products/compare-sap/" },
      { label: "Bulk & OEM enquiry", href: "/products/bulk-oem-enquiry/" },
    ],
  },
  {
    icon: FlaskConical,
    title: "Researchers & institutions",
    body: "Read the science, request data and plan trials with us.",
    links: [
      { label: "Knowledge Centre", href: "/knowledge-centre/" },
      { label: "Research partnerships", href: "/partners/apply/?partnerType=institutional" },
    ],
  },
];

export default function Home() {
  const cropGuides = crops.filter((c) => c.group !== "Practice");
  return (
    <>
      <section className="bg-gel-50">
        <div className="wrap grid gap-10 pb-10 pt-12 sm:pt-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-14 lg:pt-20">
          <div>
            <h1 className="text-[2.75rem] leading-[1.02] sm:text-[4rem] lg:text-[5rem] [font-stretch:80%]">Hold water where the roots are.</h1>
            <p className="mt-6 max-w-xl text-lg text-basalt-600 sm:text-xl">
              {site.brand} makes super absorbent polymers for Indian farms, nurseries and industry, and helps you choose the right grade and dose. Promoted from {site.city} since {site.since}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/knowledge-centre/selection-guide/#calculator">Estimate hydrogel for your farm</ButtonLink>
              <ButtonLink href="/products/" variant="secondary">
                See the product range
              </ButtonLink>
            </div>
          </div>
          <div className="border-l-2 border-drip-600 pl-5 lg:mb-2">
            <p className="text-basalt-700">
              One gram of agricultural hydrogel can hold <strong className="text-basalt-900">hundreds of grams of water</strong> in pure water conditions, and gives it back to roots as the soil dries.
            </p>
            <Link href="/knowledge-centre/how-hydrogel-works/" className="link mt-3 inline-block font-semibold">
              How hydrogel works in soil
            </Link>
          </div>
        </div>
        <SoilCrossSection />
      </section>

      <Section>
        <SectionHeading title="Start with what you need" lead="Four routes through the site, depending on who you are." />
        <ul className="grid border-t border-gel-300 md:grid-cols-2">
          {audiences.map((a, i) => (
            <li key={a.title} className={`border-b border-gel-300 py-7 md:px-8 ${i % 2 === 0 ? "md:border-r md:pl-0" : ""}`}>
              <a.icon aria-hidden className="size-6 text-drip-600" />
              <h3 className="mt-3 text-2xl">{a.title}</h3>
              <p className="mt-1.5 text-basalt-600">{a.body}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {a.links.map((l) => (
                  <Link key={l.href} href={l.href} className="link font-semibold">
                    {l.label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <SectionHeading
          title="Five product lines, one chemistry family"
          lead="All are cross-linked polymers. They differ in counter-ion, crosslinking and form — which decides where each belongs."
          action={
            <ButtonLink href="/products/compare-sap/" variant="secondary">
              Compare products
            </ButtonLink>
          }
        />
        <ul className="grid gap-px overflow-hidden rounded-lg border border-gel-300 bg-gel-300 md:grid-cols-2 lg:grid-cols-5">
          {products.map((p) => (
            <li key={p.slug} className="flex flex-col bg-white p-5">
              <Tag tone={p.sectors.includes("agriculture") ? "vine" : "drip"}>{p.grade}</Tag>
              <h3 className="mt-3 text-xl">{p.name}</h3>
              <p className="mt-2 flex-1 text-[0.95rem] text-basalt-600">{p.tagline}</p>
              <p className="mt-4 text-sm text-basalt-500">
                {p.specs[1].label}: <span className="num font-semibold text-basalt-800">{p.specs[1].value}</span>
              </p>
              <Link href={`/products/${p.slug}/`} className="link mt-3 font-semibold">
                View {p.shortName.toLowerCase()}
                <span className="sr-only">: {p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-basalt-500">Absorption values are indicative for the polymer class; the Technical Data Sheet for each grade governs.</p>
      </Section>

      <Section>
        <SectionHeading
          title="Absorb, hold, release, repeat"
          lead="What one granule does in the root zone across each irrigation."
          action={
            <Link href="/knowledge-centre/how-hydrogel-works/" className="link font-semibold">
              Read the full explanation
            </Link>
          }
        />
        <HydrogelCycle />
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-[1.85rem] text-white sm:text-[2.35rem]">Crop guides for Maharashtra&apos;s orchards and fields</h2>
            <p className="mt-4 text-lg text-gel-300">When to apply, where to place it, and a starting dose for each crop — with the calculator one click away.</p>
            <ButtonLink href="/knowledge-centre/selection-guide/#calculator" variant="onDark" className="mt-7">
              Open the dosage calculator
            </ButtonLink>
          </div>
          <ul className="grid grid-cols-1 border-t border-white/15 sm:grid-cols-2">
            {cropGuides.map((c) => (
              <li key={c.slug} className="border-b border-white/15">
                <Link href={`/applications/agriculture/${c.slug}/`} className="group flex items-center justify-between gap-3 py-4 sm:pr-6">
                  <span>
                    <span className="block text-xl font-semibold text-white [font-stretch:90%] group-hover:text-drip-100">Hydrogel for {c.name.toLowerCase()}</span>
                    <span className="block text-sm text-gel-300">{c.group}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 text-gel-300 group-hover:text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="num text-[5.5rem] font-extrabold leading-none text-basalt-900 [font-stretch:75%] sm:text-[7.5rem]">{site.since}</p>
            <h2 className="mt-3 text-[1.85rem] sm:text-[2.35rem]">A Nashik brand, built in the field</h2>
          </div>
          <div className="prose-sh self-end">
            <p>
              Sarovar Hydrogel has been promoted to growers since {site.since} by {site.group}, from Nashik — a district where grapes, pomegranate and onion are grown on light murrum and heavy black soils, and where every irrigation counts.
            </p>
            <p>
              We publish our record as it is documented: dated product records, field demonstrations and test results. Where a claim isn&apos;t backed yet, this site says so.
            </p>
            <p className="flex flex-wrap gap-x-6 font-sans font-semibold">
              <Link href="/about/our-journey/">Our journey</Link>
              <Link href="/research/">Research & field evidence</Link>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">From the Knowledge Centre</h2>
            <div className="mt-6">
              {articles.slice(0, 4).map((a) => (
                <LinkRow key={a.slug} href={`/knowledge-centre/${a.slug}/`} title={a.title} meta={<span className="text-sm text-basalt-500">{a.readingMinutes} min read</span>}>
                  {a.summary}
                </LinkRow>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">Documents and buying</h2>
            <div className="mt-6">
              {docTypes.map((d) => (
                <LinkRow key={d.slug} href={`/products/${d.slug}/`} title={d.name}>
                  {d.description}
                </LinkRow>
              ))}
              <LinkRow href="/products/request-sample/" title="Request a sample">Test a grade on your crop, line or liquid before ordering.</LinkRow>
              <LinkRow href="/products/bulk-oem-enquiry/" title="Bulk & OEM enquiry">Scheduled supply, private label and export.</LinkRow>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
