import { PageHero, Section, SectionHeading, LinkRow, ButtonLink } from "@/components/ui";
import { ProductCatalogue } from "@/components/tools/ProductCatalogue";
import { ProductSelector } from "@/components/tools/ProductSelector";
import { CtaBand } from "@/components/layout/CtaBand";
import { productSupportLinks } from "@/content/navigation";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Products — super absorbent polymers & hydrogel",
  "Potassium polyacrylate agricultural hydrogel, sodium polyacrylate, starch-based hydrogel, cold-chain gel polymer and custom-crosslinked SAP — specifications, documents and enquiries.",
  "/products/",
);

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        title="Products"
        lead="Five super absorbent polymer lines with specifications, available forms, technical documents and enquiry options."
      >
        <ButtonLink href="/products/compare-sap/">Compare products</ButtonLink>
        <ButtonLink href="/products/request-sample/" variant="secondary">Request a sample</ButtonLink>
      </PageHero>
      <Section>
        <ProductCatalogue />
      </Section>
      <Section tone="white">
        <SectionHeading title="Not sure where to start?" lead="Two questions, one recommendation." />
        <ProductSelector />
      </Section>
      <Section>
        <SectionHeading title="Documents and buying" />
        <div className="max-w-3xl">
          {productSupportLinks.map((l) => (
            <LinkRow key={l.href} href={l.href} title={l.label} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
