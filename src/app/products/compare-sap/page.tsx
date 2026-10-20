import { PageHero, Section, SectionHeading } from "@/components/ui";
import { CompareTable } from "@/components/tools/CompareTable";
import { ProductSelector } from "@/components/tools/ProductSelector";
import { CtaBand } from "@/components/layout/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Product comparison guide — compare SAP types", "Compare potassium polyacrylate, sodium polyacrylate, starch-based hydrogel, cold-chain gel and custom SAP side by side.", "/products/compare-sap/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Products", href: "/products/" }, { label: "Comparison guide" }]} title="Product comparison guide" lead="Put two or three product lines side by side on the attributes that decide where each one belongs." />
      <Section>
        <CompareTable />
      </Section>
      <Section tone="white">
        <SectionHeading title="Still deciding?" lead="Answer two questions for a recommendation." />
        <ProductSelector />
      </Section>
      <CtaBand />
    </>
  );
}
