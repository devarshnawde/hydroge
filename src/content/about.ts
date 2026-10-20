export interface AboutPage {
  slug: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
  /** content Sarovar still needs to supply for this page */
  pending?: { title: string; body: string };
}

export const aboutPages: AboutPage[] = [
  {
    slug: "our-journey",
    title: "Our journey since 2016",
    lead: "Sarovar Hydrogel has been promoted to growers from Nashik since 2016. This page records the milestones we can document.",
    sections: [
      {
        heading: "Where it started",
        body: [
          "Sarovar Agro Group works from Nashik, at the centre of one of India's most intensive horticulture belts. Vineyards, pomegranate orchards and onion fields here depend on drip irrigation and on rainfall that arrives unevenly.",
          "The Sarovar Hydrogel brand was introduced to this market in 2016, through Sarovar Nutrifert & Bio Organic Pvt. Ltd., to help growers hold irrigation water in the root zone.",
        ],
      },
      {
        heading: "How we record our history",
        body: [
          "A legacy claim is only as good as the evidence behind it. Each milestone on this timeline is published together with a dated record — a product registration, an invoice series, a demonstration report or a publication — and nothing is added without one.",
        ],
      },
    ],
    pending: {
      title: "Further milestones are being verified",
      body: "Product launches, first dealer appointments, demonstrations and publications from 2016 onwards will be added here with their dated records.",
    },
  },
  {
    slug: "why-sarovar",
    title: "Why Sarovar Hydrogel",
    lead: "A hydrogel supplier that explains its product as carefully as it sells it.",
    sections: [
      {
        heading: "What we do differently",
        body: ["Buying hydrogel should not depend on trust alone. We focus on the information a grower or buyer needs to decide:"],
        list: [
          "Agricultural grades built on potassium polyacrylate, which adds no sodium to soil.",
          "Crop-wise placement and dosage guidance, written for Indian conditions and units.",
          "Technical Data Sheets, Safety Data Sheets and a Certificate of Analysis for every batch.",
          "Honest limits: where hydrogel helps, where it does not, and how water quality changes results.",
          "One team for farmers, dealers, OEM buyers and researchers — from Nashik.",
        ],
      },
      {
        heading: "Beyond agriculture",
        body: [
          "The same polymer know-how serves cold-chain gel packs, industrial liquid solidification, hygiene products and custom specifications, so industrial buyers get the same documentation and technical discipline.",
        ],
      },
    ],
  },
  {
    slug: "sap-expertise",
    title: "Our expertise in super absorbent polymers",
    lead: "Five SAP chemistries and grades, from agricultural granules to custom-crosslinked powders.",
    sections: [
      {
        heading: "Chemistries we work with",
        body: [],
        list: [
          "Potassium polyacrylate — agricultural hydrogel for soil.",
          "Sodium polyacrylate — industrial and hygiene grades.",
          "Starch-based and starch-grafted hydrogels — higher bio-based content.",
          "Gel-pack grade polymer — for cold-chain packs.",
          "Custom-crosslinked SAP — particle size, absorption and gel strength to specification.",
        ],
      },
      {
        heading: "What expertise means in practice",
        body: [
          "Choosing a grade is a matter of balancing absorption against gel strength, particle size against dust and speed, and field life against biodegradation. We help buyers make those trade-offs explicitly, with test methods agreed in advance.",
        ],
      },
    ],
  },
  {
    slug: "quality",
    title: "Quality, testing & documentation",
    lead: "Every batch is tested and documented, so what you receive matches what you specified.",
    sections: [
      {
        heading: "Documents you receive",
        body: [],
        list: [
          "Technical Data Sheet (TDS) — typical properties and usage for each grade.",
          "Certificate of Analysis (CoA) — measured results for your batch, with every order.",
          "Safety Data Sheet (SDS) — handling, storage and first aid.",
        ],
      },
      {
        heading: "What we test",
        body: ["Depending on the grade, batch testing covers:"],
        list: [
          "Absorption capacity in deionised water and 0.9% saline.",
          "Centrifuge retention and absorption under load for hygiene grades.",
          "Particle size distribution by sieve analysis.",
          "Moisture content and pH.",
          "Residual monomer for hygiene and specialty grades.",
        ],
      },
      {
        heading: "Retained samples and traceability",
        body: ["Each batch carries a batch number that links the CoA to the production record. Quote it in any support request so the batch can be traced."],
      },
    ],
  },
  {
    slug: "recognition",
    title: "Certifications & recognition",
    lead: "Certificates, registrations and recognition — each listed with its issuing body and validity.",
    sections: [
      {
        heading: "How we list certifications",
        body: ["Each entry will show the issuing body, certificate number and validity date, and can be shared on request for verification."],
      },
    ],
    pending: {
      title: "Certificates are being added",
      body: "Sarovar's certificates and registrations will be listed here once copies are verified. Procurement teams can request current copies now.",
    },
  },
  {
    slug: "research-development",
    title: "Research & development",
    lead: "New grades, field trials and partnerships with agricultural universities and research institutions.",
    sections: [
      {
        heading: "Focus areas",
        body: [],
        list: [
          "Absorption in hard and saline irrigation water typical of Maharashtra borewells.",
          "Starch-based grades with documented biodegradation.",
          "Crop-specific placement and dosage for horticulture.",
          "Custom grades for OEM and industrial partners.",
        ],
      },
      {
        heading: "Work with us",
        body: ["Universities, KVKs, FPOs and research institutions can propose joint trials or request material for study through our institutional partnership route."],
      },
    ],
  },
];

export function getAboutPage(slug: string) {
  return aboutPages.find((p) => p.slug === slug);
}
