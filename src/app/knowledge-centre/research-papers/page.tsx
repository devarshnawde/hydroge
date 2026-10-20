import { ButtonLink, Pending, PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Research papers, references & downloads", "Research references on super absorbent polymers and agricultural hydrogel, and Sarovar publications.", "/knowledge-centre/research-papers/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre/" }, { label: "Research papers & downloads" }]} title="Research papers, references & downloads" lead="Peer-reviewed research and Sarovar publications on hydrogel in agriculture, listed with full citations." />
      <Section>
        <div className="max-w-3xl space-y-8">
          <Pending title="The reference library is being compiled" action={<ButtonLink variant="secondary" href="/partners/apply/?partnerType=institutional">Propose a research collaboration</ButtonLink>}>
            Each entry will carry a full citation, a one-paragraph plain-language summary and a link to the publisher. Sarovar&apos;s own trial reports will be added as they are published. Researchers can request material or data through the institutional partnership route.
          </Pending>
          <div className="prose-sh">
            <h2 className="mt-0!">How references are chosen</h2>
            <ul>
              <li>Peer-reviewed journal articles and theses from recognised institutions.</li>
              <li>Field studies under Indian conditions are prioritised.</li>
              <li>Each summary states the crop, soil, dose and what was measured — not only the headline result.</li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
