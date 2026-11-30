import type { Metadata } from "next";
import { site } from "@/content/site";

export const OG_IMAGE = { url: "/og-default.png", width: 1200, height: 630, alt: "Sarovar Hydrogel — agricultural hydrogel & super absorbent polymers, Nashik" };

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.brand}`, description, url: path, siteName: site.brand, locale: "en_IN", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  };
}
