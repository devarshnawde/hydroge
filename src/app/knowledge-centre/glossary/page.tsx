import { PageHero, Section } from "@/components/ui";
import { GlossaryList } from "@/components/tools/GlossaryList";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Hydrogel glossary", "Definitions of SAP and hydrogel terms: CRC, AUL, crosslinking, gel blocking, black cotton soil and more.", "/knowledge-centre/glossary/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre/" }, { label: "Glossary" }]} title="Hydrogel glossary" lead="The terms you will meet on data sheets, in crop guides and in conversations with suppliers." />
      <Section>
        <GlossaryList />
      </Section>
    </>
  );
}
