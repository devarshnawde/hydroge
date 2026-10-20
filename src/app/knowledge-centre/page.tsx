import Link from "next/link";
import { Calculator, BookOpenText, HelpCircle, Library } from "lucide-react";
import { LinkRow, PageHero, Section } from "@/components/ui";
import { articles } from "@/content/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("SAP & Hydrogel Knowledge Centre", "Plain-language science of super absorbent polymers and agricultural hydrogel, with a glossary, FAQs, a selection guide and a dosage calculator.", "/knowledge-centre/");

const tools = [
  { icon: Calculator, title: "Selection guide & calculator", body: "Pick a product and estimate quantity.", href: "/knowledge-centre/selection-guide/" },
  { icon: BookOpenText, title: "Glossary", body: "CRC, AUL, crosslinking and other terms.", href: "/knowledge-centre/glossary/" },
  { icon: HelpCircle, title: "Technical FAQs", body: "Common questions from growers and buyers.", href: "/knowledge-centre/faqs/" },
  { icon: Library, title: "Research papers & downloads", body: "References and Sarovar publications.", href: "/knowledge-centre/research-papers/" },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Knowledge Centre" }]} title="SAP & Hydrogel Knowledge Centre" lead="How super absorbent polymers work, how to choose between them, and how to use them well — written for growers, buyers and students alike." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">Articles</h2>
            <div className="mt-5">
              {articles.map((a) => (
                <LinkRow key={a.slug} href={`/knowledge-centre/${a.slug}/`} title={a.title} meta={<span className="text-sm text-basalt-500">{a.readingMinutes} min read</span>}>
                  {a.summary}
                </LinkRow>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[1.85rem] sm:text-[2.2rem]">Tools & reference</h2>
            <ul className="mt-5 space-y-3">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="flex gap-3 rounded-lg border border-gel-300 bg-white p-4 hover:border-drip-600">
                    <t.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-drip-600" />
                    <span><span className="block font-semibold">{t.title}</span><span className="text-[0.95rem] text-basalt-600">{t.body}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
