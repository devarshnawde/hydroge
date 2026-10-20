import { LinkRow, PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { aboutLinks } from "@/content/navigation";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Sarovar Agro Group, Nashik", "Sarovar Agro Group and Sarovar Nutrifert & Bio Organic Pvt. Ltd., Nashik — promoting Sarovar Hydrogel since 2016.", "/about/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "About" }]} title={`About ${site.group}, ${site.city}`} lead={`${site.legalName} brings super absorbent polymer technology to Indian agriculture and industry, promoting the ${site.brand} brand since ${site.since}.`} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="prose-sh">
            <p>We started with a farmer&apos;s problem: water that is pumped, paid for and then lost below the roots. Hydrogel is one of the few tools that keeps more of it where the crop can use it.</p>
            <p>From that agricultural base, our work has grown to cover the wider family of super absorbent polymers — for cold-chain packs, hygiene products, industrial liquids and custom specifications.</p>
          </div>
          <div>
            {aboutLinks.map((l) => <LinkRow key={l.href} href={l.href} title={l.label}>{l.description}</LinkRow>)}
          </div>
        </div>
      </Section>
      <CtaBand title="Talk to the team" body="Questions about Sarovar, our products or partnerships." primary={{ label: "Contact us", href: "/contact/" }} secondary={{ label: "Become a partner", href: "/partners/" }} />
    </>
  );
}
