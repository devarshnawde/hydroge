import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { products } from "@/content/products";
import { sectors } from "@/content/applications";
import { crops } from "@/content/crops";
import { articles } from "@/content/articles";
import { aboutPages } from "@/content/about";
import { legalPages } from "@/content/legal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about/", ...aboutPages.map((p) => `/about/${p.slug}/`),
    "/products/", ...products.map((p) => `/products/${p.slug}/`),
    "/products/technical-data-sheets/", "/products/certificates-of-analysis/", "/products/safety-data-sheets/",
    "/products/compare-sap/", "/products/request-sample/", "/products/bulk-oem-enquiry/",
    "/applications/", ...sectors.map((s) => `/applications/${s.slug}/`), ...crops.map((c) => `/applications/agriculture/${c.slug}/`),
    "/knowledge-centre/", ...articles.map((a) => `/knowledge-centre/${a.slug}/`),
    "/knowledge-centre/glossary/", "/knowledge-centre/faqs/", "/knowledge-centre/research-papers/", "/knowledge-centre/selection-guide/",
    "/research/", "/videos/", "/partners/", "/partners/find-a-dealer/", "/partners/apply/", "/contact/",
    ...legalPages.map((l) => `/legal/${l.slug}/`),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).toString(), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
