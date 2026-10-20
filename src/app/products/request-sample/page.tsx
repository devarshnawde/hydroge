import { PageHero, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/tools/EnquiryForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Request a sample", "Request a sample of Sarovar Hydrogel or SAP to test on your crop, production line or liquid.", "/products/request-sample/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Products", href: "/products/" }, { label: "Request a sample" }]} title="Request a sample" lead="Test a grade in your own conditions before you order. Tell us the product, how much you need for testing and where to send it." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
          <EnquiryForm types={["quote"]} presets={{ requestKind: "sample" }} />
          <aside className="space-y-3 text-[0.95rem] text-basalt-600">
            <h2 className="text-lg">What happens next</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>The team confirms the grade and sample size with you by phone.</li>
              <li>The sample ships with its Technical Data Sheet and Safety Data Sheet.</li>
              <li>After testing, we review results and quote for your volume.</li>
            </ol>
          </aside>
        </div>
      </Section>
    </>
  );
}
