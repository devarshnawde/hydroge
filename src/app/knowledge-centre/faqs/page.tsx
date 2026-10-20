import { ChevronDown } from "lucide-react";
import { PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { faqs } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Technical FAQs", "Answers to common questions about agricultural hydrogel and SAP: field life, dosage, water quality, documents and samples.", "/knowledge-centre/faqs/");

const topics = ["Farming", "Product", "Buying"] as const;

export default function Page() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero crumbs={[{ label: "Knowledge Centre", href: "/knowledge-centre/" }, { label: "Technical FAQs" }]} title="Technical FAQs" lead="Short answers to the questions growers and buyers ask most." />
      <Section>
        <div className="max-w-3xl space-y-12">
          {topics.map((t) => (
            <div key={t}>
              <h2 className="text-2xl">{t === "Farming" ? "Using hydrogel on the farm" : t === "Product" ? "About the products" : "Buying, samples and documents"}</h2>
              <div className="mt-4 border-t border-gel-300">
                {faqs.filter((f) => f.topic === t).map((f) => (
                  <details key={f.q} className="group border-b border-gel-300">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [font-stretch:92%] [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <ChevronDown aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="prose-sh pb-5">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <CtaBand title="Question not answered here?" primary={{ label: "Ask the technical team", href: "/contact/?type=technical" }} secondary={{ label: "Browse the glossary", href: "/knowledge-centre/glossary/" }} />
    </>
  );
}
