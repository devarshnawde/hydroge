import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { sectors } from "@/content/applications";
import { productMap } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Applications & industries", "Hydrogel and SAP for agriculture, forestry & landscaping, cold chain, industrial waste solidification and personal hygiene.", "/applications/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Applications" }]} title="Applications & industries" lead="Where super absorbent polymers are used, which grade fits each job, and what to ask before buying." />
      <Section>
        <ol className="divide-y divide-gel-300 border-y border-gel-300">
          {sectors.map((s) => (
            <li key={s.slug} className="grid gap-4 py-8 md:grid-cols-[1fr_1fr] md:gap-12">
              <div>
                <h2 className="text-2xl sm:text-[1.9rem]">
                  <Link href={`/applications/${s.slug}/`} className="hover:text-drip-700 hover:underline underline-offset-4">{s.name}</Link>
                </h2>
                <p className="mt-2 text-basalt-600">{s.summary}</p>
                <p className="mt-3 text-sm text-basalt-500">For {s.audience.toLowerCase()}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-basalt-500">Recommended products</p>
                <ul className="mt-2 space-y-1.5">
                  {s.products.map((p) => (
                    <li key={p}><Link href={`/products/${p}/`} className="link">{productMap[p].name}</Link></li>
                  ))}
                </ul>
                <Link href={`/applications/${s.slug}/`} className="mt-4 inline-block font-semibold text-basalt-900 hover:text-drip-700">
                  Explore {s.shortName.toLowerCase()}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
