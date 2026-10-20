import { PageHero, Section } from "@/components/ui";
import { DocumentLibrary } from "@/components/tools/DocumentLibrary";
import { docTypes } from "@/content/media";
import type { DocType } from "@/content/types";
import Link from "next/link";

export function DocPage({ type }: { type: DocType }) {
  const d = docTypes.find((x) => x.type === type)!;
  return (
    <>
      <PageHero crumbs={[{ label: "Products", href: "/products/" }, { label: d.name }]} title={d.name} lead={d.description} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
          <DocumentLibrary types={[type]} />
          <aside className="space-y-4 text-[0.95rem] text-basalt-600">
            <h2 className="text-lg">How document requests work</h2>
            <p>Documents are issued for the specific grade and batch you are working with, so the values match what you receive.</p>
            <p>Send a request and the technical team will email the document. An email address is required for document requests.</p>
            <p className="font-semibold text-basalt-800">Other documents</p>
            <ul className="space-y-1.5">
              {docTypes.filter((x) => x.type !== type).map((x) => (
                <li key={x.slug}><Link className="link" href={`/products/${x.slug}/`}>{x.name}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
