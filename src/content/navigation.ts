import { products } from "./products";
import { sectors } from "./applications";
import { articles } from "./articles";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  intro: string;
  columns: { heading: string; links: NavLink[] }[];
}

export const aboutLinks: NavLink[] = [
  { label: "Our journey since 2016", href: "/about/our-journey/", description: "How the Sarovar Hydrogel brand began in Nashik." },
  { label: "Why Sarovar Hydrogel", href: "/about/why-sarovar/", description: "What we do differently for growers and buyers." },
  { label: "Our expertise in SAP", href: "/about/sap-expertise/", description: "Polymer chemistries, grades and applications we cover." },
  { label: "Quality, testing & documentation", href: "/about/quality/", description: "How every batch is tested and documented." },
  { label: "Certifications & recognition", href: "/about/recognition/", description: "Verified certificates and registrations." },
  { label: "Research & development", href: "/about/research-development/", description: "New grades, field trials and research partnerships." },
];

export const productSupportLinks: NavLink[] = [
  { label: "Technical Data Sheets", href: "/products/technical-data-sheets/" },
  { label: "Certificates of Analysis", href: "/products/certificates-of-analysis/" },
  { label: "Safety Data Sheets", href: "/products/safety-data-sheets/" },
  { label: "Product comparison guide", href: "/products/compare-sap/" },
  { label: "Request a sample", href: "/products/request-sample/" },
  { label: "Bulk & OEM enquiry", href: "/products/bulk-oem-enquiry/" },
];

export const knowledgeLinks: NavLink[] = [
  ...articles.map((a) => ({ label: a.title, href: `/knowledge-centre/${a.slug}/` })),
  { label: "Glossary", href: "/knowledge-centre/glossary/" },
  { label: "Technical FAQs", href: "/knowledge-centre/faqs/" },
  { label: "Research papers & downloads", href: "/knowledge-centre/research-papers/" },
  { label: "Selection guide & calculator", href: "/knowledge-centre/selection-guide/" },
  { label: "Blog & news", href: "/blog/" },
];

export const partnerLinks: NavLink[] = [
  { label: "Become an agricultural dealer", href: "/partners/apply/?partnerType=agri-dealer" },
  { label: "Become an industrial distributor", href: "/partners/apply/?partnerType=industrial-distributor" },
  { label: "Find an authorised dealer", href: "/partners/find-a-dealer/" },
  { label: "Bulk supply & export", href: "/partners/apply/?partnerType=export" },
  { label: "OEM & private label", href: "/partners/apply/?partnerType=oem" },
  { label: "Institutional & research partnerships", href: "/partners/apply/?partnerType=institutional" },
];

export const contactLinks: NavLink[] = [
  { label: "General enquiries", href: "/contact/?type=general" },
  { label: "Technical consultation", href: "/contact/?type=technical" },
  { label: "Samples & quotations", href: "/contact/?type=quote" },
  { label: "Field trial requests", href: "/contact/?type=field-trial" },
  { label: "Support & feedback", href: "/contact/?type=support" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy policy", href: "/legal/privacy-policy/" },
  { label: "Terms & conditions", href: "/legal/terms-and-conditions/" },
  { label: "Cookie policy", href: "/legal/cookie-policy/" },
  { label: "Product disclaimer", href: "/legal/product-disclaimer/" },
];

export const mainNav: NavGroup[] = [
  {
    label: "Products",
    href: "/products/",
    intro: "Five SAP lines with specifications, documents and enquiry options.",
    columns: [
      { heading: "Product lines", links: products.map((p) => ({ label: p.name, href: `/products/${p.slug}/`, description: p.shortName })) },
      { heading: "Documents & buying", links: productSupportLinks },
    ],
  },
  {
    label: "Applications",
    href: "/applications/",
    intro: "Where hydrogel and SAP are used, by industry and by crop.",
    columns: [
      { heading: "Industries", links: sectors.map((s) => ({ label: s.shortName, href: `/applications/${s.slug}/`, description: s.audience })) },
      {
        heading: "Crop guides",
        links: [
          { label: "Grapes", href: "/applications/agriculture/grapes/" },
          { label: "Pomegranate", href: "/applications/agriculture/pomegranate/" },
          { label: "Banana", href: "/applications/agriculture/banana/" },
          { label: "Citrus & mango", href: "/applications/agriculture/citrus-mango/" },
          { label: "Vegetables", href: "/applications/agriculture/vegetables/" },
          { label: "Turmeric & ginger", href: "/applications/agriculture/turmeric-ginger/" },
          { label: "Drip & root-zone application", href: "/applications/agriculture/drip-irrigation/" },
          { label: "Nurseries & transplanting", href: "/applications/agriculture/nurseries-transplanting/" },
        ],
      },
    ],
  },
  {
    label: "Knowledge Centre",
    href: "/knowledge-centre/",
    intro: "Plain-language science of SAP and hydrogel, with tools to choose and dose.",
    columns: [
      { heading: "Learn", links: knowledgeLinks.slice(0, articles.length) },
      { heading: "Tools & reference", links: knowledgeLinks.slice(articles.length) },
    ],
  },
  {
    label: "Research",
    href: "/research/",
    intro: "Field trials, lab methods and the evidence behind our recommendations.",
    columns: [
      {
        heading: "Evidence",
        links: [
          { label: "Agricultural field trials", href: "/research/#field-trials" },
          { label: "Laboratory testing & methods", href: "/research/#lab-methods" },
          { label: "Water absorption test results", href: "/research/#absorption-tests" },
          { label: "Farmer & industrial case studies", href: "/research/#case-studies" },
          { label: "Independent research & references", href: "/research/#references" },
        ],
      },
      { heading: "Watch", links: [{ label: "Videos & demonstrations", href: "/videos/" }] },
    ],
  },
  {
    label: "Partners",
    href: "/partners/",
    intro: "Dealers, distributors, OEM and institutional partners across India.",
    columns: [{ heading: "Work with us", links: partnerLinks }],
  },
  {
    label: "About",
    href: "/about/",
    intro: "Sarovar Agro Group, Nashik — promoting Sarovar Hydrogel since 2016.",
    columns: [{ heading: "Company", links: aboutLinks }],
  },
];
