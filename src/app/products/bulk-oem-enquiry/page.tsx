import { PageHero, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/tools/EnquiryForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Bulk & OEM enquiry", "Bulk supply, OEM development, private label, contract manufacturing and export of super absorbent polymers.", "/products/bulk-oem-enquiry/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Products", href: "/products/" }, { label: "Bulk & OEM enquiry" }]} title="Bulk & OEM enquiry" lead="Scheduled bulk supply, custom development, private label, contract manufacturing and export." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
          <EnquiryForm types={["bulk-oem"]} />
          <aside className="space-y-3 text-[0.95rem] text-basalt-600">
            <h2 className="text-lg">Include if you can</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>Target values and the test methods you use (e.g. CRC, AUL, gelling time).</li>
              <li>Particle size range and packing format.</li>
              <li>Annual volume and delivery schedule.</li>
              <li>Destination plant or port, and certifications required.</li>
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
