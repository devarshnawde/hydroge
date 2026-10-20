import Link from "next/link";
import { ButtonLink, PageHero, Pending, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { fieldTrials } from "@/content/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Research, testing & field evidence", "Agricultural field trials, laboratory test methods, water absorption results and case studies for Sarovar Hydrogel.", "/research/");

const methods = [
  { name: "Free swell capacity", how: "Tea-bag method: a weighed sample swells freely in deionised water or 0.9% saline; absorption is reported in g/g." },
  { name: "Centrifuge retention (CRC)", how: "The swollen sample is spun to remove loosely held liquid; retained liquid is reported in g/g." },
  { name: "Absorption under load (AUL)", how: "The sample absorbs saline while pressed under a set weight (0.3 or 0.7 psi)." },
  { name: "Particle size distribution", how: "Sieve analysis; the share of particles in each size band is reported on the CoA." },
  { name: "Moisture and pH", how: "Loss on drying, and pH of a 1% gel." },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Research" }]} title="Research, testing & field evidence" lead="The evidence behind our recommendations: how we test, what field trials show, and where independent research stands." />
      <Section id="field-trials">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Agricultural field trials</h2>
        <p className="mt-2 max-w-2xl text-basalt-600">Each trial will be published with its location, season, crop, soil, dose, method and measured results — including trials that showed little effect.</p>
        <div className="mt-6">
          {fieldTrials.length === 0 ? (
            <Pending title="Trial reports are being prepared for publication" action={<ButtonLink variant="secondary" href="/contact/?type=field-trial">Host a trial on your farm</ButtonLink>}>
              Sarovar&apos;s demonstration and trial records are being compiled into a consistent format before they are published here.
            </Pending>
          ) : (
            <ul>{fieldTrials.map((t) => <li key={t.title}>{t.title}</li>)}</ul>
          )}
        </div>
      </Section>
      <Section id="lab-methods" tone="white">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Laboratory testing & methods</h2>
        <p className="mt-2 max-w-2xl text-basalt-600">Standard methods used across the SAP industry. Values on our Technical Data Sheets state which method was used.</p>
        <dl className="mt-6 divide-y divide-gel-200 border-y border-gel-300">
          {methods.map((m) => (
            <div key={m.name} className="grid gap-1 py-4 md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="font-semibold">{m.name}</dt>
              <dd className="text-basalt-700">{m.how}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="absorption-tests">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">Water absorption test results</h2>
            <p className="mt-3 text-basalt-600">Absorption in deionised water, saline and representative irrigation water will be published per grade, so growers can see the effect of their own water quality.</p>
            <Link href="/knowledge-centre/absorption-under-different-water-conditions/" className="link mt-4 inline-block font-semibold">Why absorption falls in hard and saline water</Link>
          </div>
          <Pending title="Grade-wise results to follow">Results will appear here as each grade&apos;s test series is completed and reviewed.</Pending>
        </div>
      </Section>
      <Section id="case-studies" tone="white">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Farmer & industrial case studies</h2>
        <p className="mt-2 max-w-2xl text-basalt-600">Case studies are published with the customer&apos;s consent, using their own words and measurements.</p>
        <div className="mt-6">
          <Pending title="No case studies published yet" action={<ButtonLink variant="secondary" href="/contact/?type=support&topic=feedback">Share your experience</ButtonLink>}>
            If you have used Sarovar Hydrogel and recorded the results, we would like to hear from you.
          </Pending>
        </div>
      </Section>
      <Section id="references">
        <h2 className="text-[1.85rem] sm:text-[2.2rem]">Independent research & references</h2>
        <p className="mt-2 max-w-2xl text-basalt-600">
          Peer-reviewed literature on hydrogel in agriculture is collected in the <Link className="link" href="/knowledge-centre/research-papers/">research papers library</Link>, each with a plain-language summary.
        </p>
      </Section>
      <CtaBand title="Researching hydrogel?" body="Universities, KVKs and research institutions can request material or propose joint trials." primary={{ label: "Propose a research partnership", href: "/partners/apply/?partnerType=institutional" }} secondary={{ label: "Request a field trial", href: "/contact/?type=field-trial" }} />
    </>
  );
}
