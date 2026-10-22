import { products } from "@/content/products";
import { sectors } from "@/content/applications";
import { crops } from "@/content/crops";
import { articles } from "@/content/articles";
import { aboutLinks, contactLinks, legalLinks, partnerLinks, productSupportLinks } from "@/content/navigation";

export interface SearchEntry {
  title: string;
  href: string;
  kind: "Product" | "Application" | "Crop guide" | "Article" | "Page" | "Tool";
  text: string;
}

export function buildIndex(): SearchEntry[] {
  const out: SearchEntry[] = [
    ...products.map((p) => ({
      title: p.name,
      href: `/products/${p.slug}/`,
      kind: "Product" as const,
      text: [p.shortName, p.tagline, p.chemistry, p.summary, p.forms.join(" "), p.applications.map((a) => a.title).join(" ")].join(" "),
    })),
    ...sectors.map((s) => ({
      title: s.name,
      href: `/applications/${s.slug}/`,
      kind: "Application" as const,
      text: [s.summary, s.audience, s.topics.map((t) => t.title).join(" ")].join(" "),
    })),
    ...crops.map((c) => ({
      title: c.group === "Practice" ? c.name : `Hydrogel for ${c.name.toLowerCase()}`,
      href: `/applications/agriculture/${c.slug}/`,
      kind: "Crop guide" as const,
      text: [c.name, c.summary, c.waterStress].join(" "),
    })),
    ...articles.map((a) => ({
      title: a.title,
      href: `/knowledge-centre/${a.slug}/`,
      kind: "Article" as const,
      text: [a.summary, a.sections.map((s) => s.heading).join(" ")].join(" "),
    })),
    { title: "Hydrogel selection guide & dosage calculator", href: "/knowledge-centre/selection-guide/", kind: "Tool", text: "calculator dosage quantity kg per acre how much hydrogel choose product" },
    { title: "Product comparison guide", href: "/products/compare-sap/", kind: "Tool", text: "compare sodium potassium starch side by side" },
    { title: "Find an authorised dealer", href: "/partners/find-a-dealer/", kind: "Tool", text: "dealer near me state district buy" },
    { title: "Glossary", href: "/knowledge-centre/glossary/", kind: "Page", text: "terms definitions CRC AUL crosslinking" },
    { title: "Blog", href: "/blog/", kind: "Page", text: "blog news articles updates" },
    { title: "Technical FAQs", href: "/knowledge-centre/faqs/", kind: "Page", text: "questions answers" },
    { title: "Research papers & downloads", href: "/knowledge-centre/research-papers/", kind: "Page", text: "references publications" },
    { title: "Research, testing & field evidence", href: "/research/", kind: "Page", text: "field trials lab testing case studies absorption results" },
    { title: "Videos & demonstrations", href: "/videos/", kind: "Page", text: "youtube demonstration testimonials hindi marathi tutorials" },
    { title: "Dealers, distributors & OEM partners", href: "/partners/", kind: "Page", text: "partner dealership distributor export private label" },
    { title: "Contact & technical support", href: "/contact/", kind: "Page", text: "contact call enquiry quotation sample support" },
    ...[...aboutLinks, ...productSupportLinks, ...partnerLinks, ...contactLinks, ...legalLinks].map((l) => ({
      title: l.label,
      href: l.href,
      kind: "Page" as const,
      text: [l.description ?? "", l.href.replace(/[/?=&-]/g, " ")].join(" "),
    })),
  ];
  // de-duplicate by href
  const seen = new Set<string>();
  return out.filter((e) => (seen.has(e.href) ? false : (seen.add(e.href), true)));
}

const normalise = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");

const aliases: Record<string, string> = { tds: "technical data", sds: "safety data", coa: "certificate analysis", sap: "super absorbent polymer", msds: "safety data" };

export function search(index: SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const q = normalise(query).trim();
  if (!q) return [];
  const scored = index
    .map((e) => {
      const title = normalise(e.title);
      const text = normalise(e.text);
      let score = 0;
      let matchedAll = true;
      for (const t of q.split(/\s+/)) {
        const alt = aliases[t]?.split(" ") ?? [];
        const hitTitle = title.includes(t) || alt.some((a) => title.includes(a));
        const hitText = text.includes(t) || alt.some((a) => text.includes(a));
        if (!hitTitle && !hitText) matchedAll = false;
        if (hitTitle) score += title.startsWith(t) ? 6 : 4;
        else if (hitText) score += 1;
      }
      return { e, score: matchedAll ? score : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title));
  return scored.slice(0, limit).map((x) => x.e);
}
