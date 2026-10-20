import Link from "next/link";
import { ButtonLink, PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Dealers, distributors & OEM partners", "Become a Sarovar Hydrogel agricultural dealer or industrial distributor, find an authorised dealer, or partner for bulk, export, OEM and research.", "/partners/");

const routes = [
  { type: "agri-dealer", title: "Become an agricultural dealer", body: "For agri-input shops and FPOs selling to growers. We support you with crop guides, demonstration material and technical help for your customers." },
  { type: "industrial-distributor", title: "Become an industrial distributor", body: "For chemical and packaging distributors serving hygiene, cold-chain and industrial buyers." },
  { type: "export", title: "Bulk supply & export", body: "For importers and trading houses buying in container loads, with export documentation." },
  { type: "oem", title: "OEM & private-label partnerships", body: "Hydrogel packed under your brand, or SAP developed to your specification." },
  { type: "institutional", title: "Institutional & research partnerships", body: "Agricultural universities, KVKs, NGOs and government programmes running trials or plantations." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Partners" }]} title="Dealers, distributors & OEM partners" lead="Sell, distribute or co-develop Sarovar Hydrogel — or find an authorised dealer near you.">
        <ButtonLink href="/partners/apply/">Apply to partner</ButtonLink>
        <ButtonLink href="/partners/find-a-dealer/" variant="secondary">Find an authorised dealer</ButtonLink>
      </PageHero>
      <Section>
        <ul className="divide-y divide-gel-300 border-y border-gel-300">
          {routes.map((r) => (
            <li key={r.type} className="grid gap-3 py-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
              <div>
                <h2 className="text-2xl">{r.title}</h2>
                <p className="mt-1.5 max-w-2xl text-basalt-600">{r.body}</p>
              </div>
              <Link href={`/partners/apply/?partnerType=${r.type}`} className="link font-semibold">Apply</Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="white">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-[1.85rem]">What partners can expect</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-basalt-700">
              <li>A response from the partnerships team after your application is reviewed.</li>
              <li>Product training and technical documents for every grade you stock.</li>
              <li>Demonstration support for agricultural dealers.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-[1.85rem]">Looking to buy?</h2>
            <p className="mt-4 text-basalt-700">Check for an authorised dealer in your state, or ask Sarovar to supply you directly.</p>
            <ButtonLink href="/partners/find-a-dealer/" variant="secondary" className="mt-5">Find an authorised dealer</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
