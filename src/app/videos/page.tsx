import { PageHero, Section } from "@/components/ui";
import { VideoLibrary } from "@/components/tools/VideoLibrary";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Videos & demonstrations", "Sarovar Hydrogel product demonstrations, farmer videos, application tutorials, SAP science explainers and Hindi & Marathi videos.", "/videos/");

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Videos" }]} title="Videos & demonstrations" lead="See hydrogel absorb and release water, watch application tutorials, and hear from growers — in English, Hindi and Marathi." />
      <Section>
        <VideoLibrary />
      </Section>
    </>
  );
}
