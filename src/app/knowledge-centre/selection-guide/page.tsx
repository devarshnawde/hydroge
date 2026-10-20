import { PageHero, Section, SectionHeading } from "@/components/ui";
import { DosageCalculator } from "@/components/tools/DosageCalculator";
import { ProductSelector } from "@/components/tools/ProductSelector";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Hydrogel selection guide & dosage calculator", "Choose the right SAP product in two questions and estimate how much agricultural hydrogel you need per acre, hectare, guntha or plant.", "/knowledge-centre/selection-guide/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre/" }, { label: "Selection guide & calculator" }]} title="Selection guide & calculator" lead="Find the right product, then estimate how much you need. Both take under a minute." />
      <Section id="calculator">
        <DosageCalculator />
      </Section>
      <Section tone="white">
        <SectionHeading title="Selection guide" lead="Not farming? Find the right product line for your use." />
        <ProductSelector />
      </Section>
    </>
  );
}
