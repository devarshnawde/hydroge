import { PageHero, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/tools/EnquiryForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Partner application", "Apply to become a Sarovar Hydrogel dealer, distributor, export, OEM or research partner.", "/partners/apply/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Partners", href: "/partners/" }, { label: "Apply" }]} title="Partner application" lead="Tell us about your business and the territory you cover. The partnerships team reviews every application." />
      <Section>
        <div className="max-w-3xl">
          <EnquiryForm types={["partner"]} />
        </div>
      </Section>
    </>
  );
}
