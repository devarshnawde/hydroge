import { PageHero, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/tools/EnquiryForm";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta("Contact & technical support", "General enquiries, technical consultation, samples and quotations, field trial requests and customer support for Sarovar Hydrogel.", "/contact/");

export default function Page() {
  const { phone, email, address, whatsapp } = site.contact;
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Contact & technical support" lead="Choose what you need and send the details. The right team — sales, agronomy, technical or support — will respond." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
          <EnquiryForm defaultType="general" />
          <aside className="space-y-6 text-[0.95rem]">
            <div>
              <h2 className="text-lg">{site.group}</h2>
              <p className="mt-1 text-basalt-600">{site.legalName}<br />{address || `${site.city}, ${site.state}`}</p>
            </div>
            {(phone || email) && (
              <div className="space-y-1">
                <h2 className="text-lg">Call or message</h2>
                {phone && <p><a className="link" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></p>}
                {whatsapp && <p><a className="link" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
                {email && <p><a className="link" href={`mailto:${email}`}>{email}</a></p>}
              </div>
            )}
            <div>
              <h2 className="text-lg">Looking for a dealer?</h2>
              <p className="mt-1 text-basalt-600"><Link className="link" href="/partners/find-a-dealer/">Find an authorised dealer</Link> in your state.</p>
            </div>
            <div>
              <h2 className="text-lg">Need a document?</h2>
              <p className="mt-1 text-basalt-600">Choose <em>Technical consultation & documents</em> and pick the document you need.</p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
