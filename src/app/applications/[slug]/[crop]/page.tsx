import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, IndicativeNote, PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { crops, getCrop } from "@/content/crops";
import { DOSAGE_DISCLAIMER } from "@/content/dosage";
import { getProfile } from "@/lib/calculator";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return crops.map((c) => ({ slug: "agriculture", crop: c.slug }));
}
const titleFor = (c: { name: string; group: string }) => (c.group === "Practice" ? c.name : `Hydrogel for ${c.name.toLowerCase()}`);

export async function generateMetadata({ params }: { params: Promise<{ crop: string }> }) {
  const c = getCrop((await params).crop);
  return c ? pageMeta(titleFor(c), `${c.summary} Timing, placement and an indicative dose for ${c.name.toLowerCase()}.`, `/applications/agriculture/${c.slug}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string; crop: string }> }) {
  const { slug, crop } = await params;
  const c = getCrop(crop);
  if (!c || slug !== "agriculture") notFound();
  const profile = getProfile(c.dosageUse)!;
  const others = crops.filter((x) => x.slug !== c.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Applications", href: "/applications/" }, { label: "Agriculture", href: "/applications/agriculture/" }, { label: c.name }]}
        title={titleFor(c)}
        lead={c.summary}
        aside={
          <div className="rounded-lg border border-gel-300 bg-white p-5">
            <p className="text-sm text-basalt-500">Indicative starting dose</p>
            <p className="num mt-1 text-3xl font-bold [font-stretch:85%]">
              {profile.min}–{profile.max} {profile.basis === "area" ? "kg / acre" : "g / plant"}
            </p>
            <p className="mt-1 text-sm text-basalt-500">{profile.label}</p>
            <ButtonLink href={`/knowledge-centre/selection-guide/?use=${profile.id}#calculator`} className="mt-4 w-full">Calculate for my farm</ButtonLink>
          </div>
        }
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="prose-sh">
            <h2 className="mt-0!">Why water matters for {c.name.toLowerCase()}</h2>
            <p>{c.waterStress}</p>
            <h2>When to apply</h2>
            <ul>{c.timing.map((t) => <li key={t}>{t}</li>)}</ul>
            <h2>How to apply</h2>
            <ol className="list-decimal space-y-1.5 pl-5">{c.method.map((t) => <li key={t}>{t}</li>)}</ol>
            <h2>Recommended product</h2>
            <p>
              <Link href="/products/potassium-polyacrylate/">Potassium polyacrylate agricultural hydrogel</Link> — made for soil, with no sodium added. For a bio-based option with a shorter field life, see <Link href="/products/starch-based-hydrogel/">starch-based hydrogel</Link>.
            </p>
            <div className="mt-8 font-sans">
              <IndicativeNote>{DOSAGE_DISCLAIMER}</IndicativeNote>
            </div>
          </div>
          <aside>
            <h2 className="text-lg">Other crop guides</h2>
            <ul className="mt-3 space-y-2">
              {others.map((o) => (
                <li key={o.slug}><Link className="link" href={`/applications/agriculture/${o.slug}/`}>{titleFor(o)}</Link></li>
              ))}
            </ul>
            <h2 className="mt-8 text-lg">Learn more</h2>
            <ul className="mt-3 space-y-2">
              <li><Link className="link" href="/knowledge-centre/how-hydrogel-works/">How hydrogel works in soil</Link></li>
              <li><Link className="link" href="/knowledge-centre/absorption-under-different-water-conditions/">Saline and hard irrigation water</Link></li>
            </ul>
          </aside>
        </div>
      </Section>
      <CtaBand
        title={`Planning hydrogel for ${c.name.toLowerCase()}?`}
        body="Get a quotation for your quantity, or ask for a field trial to see the effect on your own plot first."
        primary={{ label: "Get a quotation", href: `/contact/?type=quote&product=potassium-polyacrylate&crop=${encodeURIComponent(c.name)}` }}
        secondary={{ label: "Request a field trial", href: `/contact/?type=field-trial&crop=${c.group === "Practice" ? "" : c.slug}` }}
      />
    </>
  );
}
