export type SectorSlug =
  | "agriculture"
  | "forestry-landscaping"
  | "cold-chain"
  | "industrial"
  | "personal-hygiene";

export type ProductSlug =
  | "potassium-polyacrylate"
  | "sodium-polyacrylate"
  | "starch-based-hydrogel"
  | "ice-pack-cold-chain-gel"
  | "custom-crosslinked-sap";

export interface SpecRow {
  label: string;
  value: string;
  note?: string;
}

export interface Product {
  slug: ProductSlug;
  name: string;
  shortName: string;
  tagline: string;
  chemistry: string;
  grade: string;
  sectors: SectorSlug[];
  forms: string[];
  summary: string;
  overview: string[];
  highlights: string[];
  specs: SpecRow[];
  applications: { title: string; body: string }[];
  usage: string[];
  considerations: string[];
  documents: DocType[];
  biodegradable: "No" | "Partly" | "Yes, with evidence on request";
  /** Comparison guide attributes, kept in one place so table rows align */
  compare: {
    bestFor: string;
    salinity: string;
    soilUse: string;
    longevity: string;
    customisation: string;
  };
  enquiryType: EnquiryType;
}

export interface Topic {
  title: string;
  body: string;
}

export interface Sector {
  slug: SectorSlug;
  name: string;
  shortName: string;
  audience: string;
  summary: string;
  intro: string[];
  topics: Topic[];
  products: ProductSlug[];
  primaryCta: { label: string; href: string };
}

export interface Crop {
  slug: string;
  name: string;
  group: "Fruit" | "Vegetable" | "Spice" | "Practice";
  summary: string;
  waterStress: string;
  timing: string[];
  method: string[];
  dosageUse: string;
}

export interface DosageProfile {
  id: string;
  label: string;
  group: "Field & vegetable crops" | "Orchards & plantations" | "Nursery, landscape & containers";
  basis: "area" | "plant";
  /** kg per acre when basis = area; grams per plant/pit when basis = plant */
  min: number;
  max: number;
  placement: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  body: string[];
  list?: string[];
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  readingMinutes: number;
  sections: ArticleSection[];
  related: { products: ProductSlug[]; articles: string[] };
}

export type DocType = "TDS" | "COA" | "SDS";

export type EnquiryType =
  | "general"
  | "technical"
  | "quote"
  | "bulk-oem"
  | "field-trial"
  | "partner"
  | "support";

export interface Video {
  id: string;
  title: string;
  category: string;
  language?: "English" | "Hindi" | "Marathi";
  youtubeId: string;
}

export interface Dealer {
  name: string;
  state: string;
  district: string;
  phone: string;
}
