import { PageHero, Section } from "@/components/ui";
import { DealerFinder } from "@/components/tools/DealerFinder";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Find an authorised dealer", "Find an authorised Sarovar Hydrogel dealer in your state, or ask Sarovar for direct supply.", "/partners/find-a-dealer/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Partners", href: "/partners/" }, { label: "Find a dealer" }]} title="Find an authorised dealer" lead="Buy Sarovar Hydrogel near you. Only dealers authorised by Sarovar are listed." />
      <Section>
        <div className="max-w-3xl">
          <DealerFinder />
        </div>
      </Section>
    </>
  );
}
