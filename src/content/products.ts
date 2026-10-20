import type { Product, ProductSlug } from "./types";

/**
 * Specification values are INDICATIVE ranges typical of each polymer class.
 * Replace them with Sarovar's Technical Data Sheet values per grade before launch.
 */
export const SPEC_NOTE =
  "Indicative values for this polymer class. The Technical Data Sheet for your grade and the Certificate of Analysis for your batch take precedence.";

export const products: Product[] = [
  {
    slug: "potassium-polyacrylate",
    name: "Potassium Polyacrylate",
    shortName: "Agricultural hydrogel",
    tagline: "Agricultural-grade hydrogel for the root zone",
    chemistry: "Cross-linked potassium polyacrylate",
    grade: "Agricultural",
    sectors: ["agriculture", "forestry-landscaping"],
    forms: ["Granules", "Coarse powder"],
    summary:
      "Granules that absorb irrigation and rain water, hold it in the root zone and release it as the soil dries. Potassium-based, so it does not add sodium to the soil.",
    overview: [
      "Potassium polyacrylate is the polymer most widely used as an agricultural hydrogel. Each granule swells into a soft gel when it meets water, holding many times its own weight, and gives that water back to roots as the surrounding soil dries.",
      "Because the counter-ion is potassium rather than sodium, it suits long-term soil use. It works best when placed close to the roots — in the planting pit, along the drip line or mixed into the seed bed — rather than scattered on the surface.",
    ],
    highlights: [
      "Holds water in the root zone between irrigations",
      "Potassium-based: no sodium build-up in soil",
      "Re-absorbs through repeated wet–dry cycles",
      "Suited to drip, pit and furrow placement",
    ],
    specs: [
      { label: "Appearance", value: "White to off-white granules" },
      { label: "Absorption, deionised water", value: "300–500 g/g" },
      { label: "Absorption, 0.9% saline", value: "40–60 g/g", note: "Falls as salts and hardness rise" },
      { label: "Particle size", value: "0.5–2.0 mm (granular)" },
      { label: "pH (1% gel)", value: "6.0–7.5" },
      { label: "Moisture", value: "≤ 8%" },
      { label: "Field life", value: "Several crop seasons", note: "Shortened by UV exposure, salts and microbial activity" },
    ],
    applications: [
      { title: "Horticulture & orchards", body: "Grapes, pomegranate, banana, citrus and mango — placed in pits or the drip wetting zone." },
      { title: "Vegetables & spices", body: "Mixed into beds or applied with basal fertiliser for onion, tomato, chilli, turmeric and ginger." },
      { title: "Nurseries & transplanting", body: "Blended into potting mix or used as a root dip to reduce transplant shock." },
      { title: "Plantations & forestry", body: "Pit application for saplings in dryland and rainfed plantings." },
    ],
    usage: [
      "Apply dry, close to the roots, then irrigate so granules can swell.",
      "Mix with soil, sand, compost or basal fertiliser for even spreading.",
      "Do not leave on the soil surface — sunlight degrades the polymer.",
      "Use the dosage calculator for a starting quantity and confirm with Sarovar's agronomy team.",
    ],
    considerations: [
      "Absorption is lower in saline or hard water; dosage may need adjustment.",
      "Store sealed in a dry place; granules absorb atmospheric moisture.",
    ],
    documents: ["TDS", "COA", "SDS"],
    biodegradable: "No",
    compare: {
      bestFor: "Farms, orchards, nurseries, plantations",
      salinity: "Moderate; absorption drops in saline water",
      soilUse: "Designed for soil",
      longevity: "Several seasons",
      customisation: "Particle size options",
    },
    enquiryType: "quote",
  },
  {
    slug: "sodium-polyacrylate",
    name: "Sodium Polyacrylate",
    shortName: "Industrial & hygiene SAP",
    tagline: "Industrial and hygiene-grade super absorbent powders and granules",
    chemistry: "Cross-linked sodium polyacrylate",
    grade: "Industrial / Hygiene",
    sectors: ["industrial", "personal-hygiene", "cold-chain"],
    forms: ["Fine powder", "Granules"],
    summary:
      "High-capacity SAP for absorbent cores, liquid solidification and absorbent products, with grades selected by absorption, retention and gel strength.",
    overview: [
      "Sodium polyacrylate is the workhorse super absorbent polymer for hygiene products and industrial liquid management. It offers the highest free-swell capacity of the common SAP chemistries.",
      "Grade selection depends on the job: diapers and sanitary products need high retention under load; solidification needs fast gelling and stable gel; packaging absorbents need dust-free particles. It is not recommended for repeated soil application because it adds sodium.",
    ],
    highlights: [
      "High free-swell and centrifuge retention capacity",
      "Grades for absorption under load and fast gelling",
      "Fine powder or granules for different dosing equipment",
      "Not intended for repeated agricultural soil use",
    ],
    specs: [
      { label: "Appearance", value: "White powder or granules" },
      { label: "Free swell, 0.9% saline", value: "50–60 g/g" },
      { label: "Centrifuge retention (CRC)", value: "30–40 g/g" },
      { label: "Absorption under load (0.7 psi)", value: "18–25 g/g", note: "Hygiene grades" },
      { label: "Particle size", value: "150–850 µm" },
      { label: "Moisture", value: "≤ 5%" },
      { label: "Residual monomer", value: "≤ 500 ppm", note: "Lower limits available for hygiene grades" },
    ],
    applications: [
      { title: "Hygiene products", body: "Absorbent cores for baby diapers, adult incontinence products and sanitary pads." },
      { title: "Liquid solidification", body: "Solidifying aqueous industrial and medical liquid waste for safer handling." },
      { title: "Absorbent pads", body: "Food-tray and packaging absorbent pads where the polymer is enclosed." },
      { title: "Cable & construction", body: "Water-blocking tapes and compounds (grade-dependent)." },
    ],
    usage: [
      "Choose the grade by the property that matters in your product: CRC, AUL, gelling speed or particle size.",
      "Dose with dust control; fine powder can irritate airways.",
      "Request an SDS before first handling and a CoA with every batch.",
    ],
    considerations: [
      "Adds sodium to soil — use potassium polyacrylate for agriculture.",
      "Absorption falls sharply in brines and multivalent-ion solutions.",
    ],
    documents: ["TDS", "COA", "SDS"],
    biodegradable: "No",
    compare: {
      bestFor: "Hygiene cores, solidification, absorbent pads",
      salinity: "Grade-dependent; tested in 0.9% saline",
      soilUse: "Not recommended",
      longevity: "Product-life dependent",
      customisation: "Grade, particle size, AUL",
    },
    enquiryType: "bulk-oem",
  },
  {
    slug: "starch-based-hydrogel",
    name: "Starch-Based / Grafted Hydrogel",
    shortName: "Bio-based hydrogel",
    tagline: "Starch-based and starch-grafted hydrogel with a biodegradable backbone",
    chemistry: "Starch-graft-polyacrylate and starch-based polymers",
    grade: "Agricultural / Specialty",
    sectors: ["agriculture", "forestry-landscaping"],
    forms: ["Granules", "Powder"],
    summary:
      "Hydrogel built on a starch backbone for buyers who need a higher bio-based share and faster breakdown in soil, with a trade-off in field life.",
    overview: [
      "Starch-grafted hydrogels attach absorbent polyacrylate chains to a natural starch backbone. The starch portion is biodegradable, so these products break down faster in soil than fully synthetic hydrogels.",
      "That faster breakdown is the trade-off: field life is usually shorter, and absorption can be lower. Biodegradation claims depend on the exact composition and test method, so Sarovar shares composition and test evidence on request rather than as a blanket claim.",
    ],
    highlights: [
      "Bio-based starch backbone",
      "Faster breakdown in soil than fully synthetic SAP",
      "Composition and biodegradation evidence on request",
      "Custom development for institutional and export buyers",
    ],
    specs: [
      { label: "Appearance", value: "Off-white to light-beige granules" },
      { label: "Absorption, deionised water", value: "150–400 g/g" },
      { label: "Bio-based content", value: "Composition-dependent", note: "Stated per grade on the TDS" },
      { label: "Particle size", value: "0.3–2.0 mm" },
      { label: "pH (1% gel)", value: "6.0–7.5" },
      { label: "Field life", value: "One to two seasons", note: "Site- and composition-dependent" },
    ],
    applications: [
      { title: "Short-cycle crops", body: "Seasonal crops where fast breakdown after harvest is preferred." },
      { title: "Sustainability-led projects", body: "Institutional and CSR plantations with bio-based material requirements." },
      { title: "Seed coatings & nurseries", body: "Germination and seedling-establishment uses (grade-dependent)." },
    ],
    usage: [
      "Place close to the roots and irrigate after application, as with synthetic hydrogel.",
      "Expect to re-apply more often than with potassium polyacrylate.",
      "Ask for the biodegradation test method and results that apply to your grade.",
    ],
    considerations: [
      "Lower longevity is the price of faster breakdown.",
      "Absorption varies more between batches of natural raw material; check the CoA.",
    ],
    documents: ["TDS", "COA", "SDS"],
    biodegradable: "Partly",
    compare: {
      bestFor: "Seasonal crops, bio-based requirements",
      salinity: "Moderate",
      soilUse: "Designed for soil",
      longevity: "One to two seasons",
      customisation: "Custom development",
    },
    enquiryType: "technical",
  },
  {
    slug: "ice-pack-cold-chain-gel",
    name: "Ice Pack & Cold Chain Gel Polymer",
    shortName: "Cold-chain gel",
    tagline: "Gel polymers for reusable ice packs and cold-chain packaging",
    chemistry: "Cross-linked sodium polyacrylate (gel-pack grade)",
    grade: "Packaging",
    sectors: ["cold-chain"],
    forms: ["Fine powder", "Granules"],
    summary:
      "Fast-gelling polymer that turns water into a stable, leak-resistant gel for reusable ice packs, gel sheets and insulated shipping.",
    overview: [
      "A gel pack holds more cold than loose water and does not slosh or leak when punctured. Gel-pack polymer is chosen for how quickly it gels, how stable that gel is across freeze–thaw cycles, and how evenly it fills the pack.",
      "Sarovar supplies gel polymer to pack and packaging manufacturers. The polymer goes inside a sealed pack; it is not meant to touch food directly.",
    ],
    highlights: [
      "Fast gelling for high-speed filling lines",
      "Stable gel across repeated freeze–thaw cycles",
      "Leak-resistant if the pack is punctured",
      "OEM and bulk supply for pack manufacturers",
    ],
    specs: [
      { label: "Appearance", value: "White powder or granules" },
      { label: "Absorption, deionised water", value: "300–500 g/g" },
      { label: "Gelling time", value: "Under 3 minutes", note: "At typical fill ratios" },
      { label: "Typical fill ratio", value: "0.5–2% polymer in water" },
      { label: "Particle size", value: "100–600 µm" },
      { label: "Moisture", value: "≤ 5%" },
    ],
    applications: [
      { title: "Reusable gel packs", body: "Pharma, vaccine and medical cold boxes." },
      { title: "Food & meat transport", body: "Sealed gel packs and sheets for fish, meat and dairy logistics." },
      { title: "E-commerce cold delivery", body: "Insulated shippers for grocery and meal kits." },
    ],
    usage: [
      "Disperse polymer into water while stirring to avoid lumps (\"fish-eyes\").",
      "Validate fill ratio and freeze–thaw stability on your own pack film.",
      "Keep the gel sealed inside the pack; label packs \"do not eat\".",
    ],
    considerations: [
      "Check regulatory requirements for food-adjacent packaging in your market.",
      "Tap-water hardness affects gel firmness; test with your production water.",
    ],
    documents: ["TDS", "COA", "SDS"],
    biodegradable: "No",
    compare: {
      bestFor: "Gel packs, cold-chain packaging",
      salinity: "Tested in production water",
      soilUse: "Not applicable",
      longevity: "Many freeze–thaw cycles",
      customisation: "Gelling speed, particle size",
    },
    enquiryType: "bulk-oem",
  },
  {
    slug: "custom-crosslinked-sap",
    name: "Specialty Custom-Crosslinked SAP",
    shortName: "Custom SAP",
    tagline: "Custom particle sizes, crosslinking and forms — powder and granules",
    chemistry: "Polyacrylate SAP with tailored crosslink density",
    grade: "Specialty / OEM",
    sectors: ["industrial", "personal-hygiene", "agriculture", "cold-chain"],
    forms: ["Powder", "Granules", "Custom cuts"],
    summary:
      "SAP developed to your specification — particle size, absorption, retention and gel strength — for OEM programmes, contract manufacturing and new product development.",
    overview: [
      "Crosslink density decides the balance between how much an SAP absorbs and how firm its gel is. Lightly crosslinked polymer absorbs more but forms a soft gel; heavily crosslinked polymer absorbs less but keeps its shape under pressure.",
      "For buyers with a defined target, Sarovar can develop a grade around it: a particle size cut for your dosing equipment, a retention level for your product, or a gel strength for your process.",
    ],
    highlights: [
      "Particle size cuts from fine powder to coarse granules",
      "Absorption–gel strength balance tuned to your target",
      "Pilot lots for qualification before bulk supply",
      "Contract manufacturing and private label",
    ],
    specs: [
      { label: "Particle size", value: "100 µm – 4 mm", note: "Cut to specification" },
      { label: "Absorption, deionised water", value: "100–600 g/g", note: "Set by crosslink density" },
      { label: "Gel strength", value: "Soft to firm", note: "Specified by the buyer's test method" },
      { label: "Counter-ion", value: "Sodium or potassium" },
      { label: "Minimum order", value: "Agreed per programme" },
    ],
    applications: [
      { title: "OEM development", body: "New absorbent products that need a polymer outside standard grades." },
      { title: "Contract manufacturing", body: "Production to a buyer's specification and quality plan." },
      { title: "Private label", body: "Agricultural hydrogel packed under a partner's brand." },
    ],
    usage: [
      "Share your target values, test methods and annual volume in the enquiry.",
      "Expect a sample–qualification–pilot cycle before bulk supply.",
    ],
    considerations: [
      "Absorption and gel strength trade off against each other; agree which one leads.",
    ],
    documents: ["TDS", "COA", "SDS"],
    biodegradable: "No",
    compare: {
      bestFor: "OEM programmes, specification-led buyers",
      salinity: "Can be tuned",
      soilUse: "Potassium grades only",
      longevity: "Specification-dependent",
      customisation: "Full specification",
    },
    enquiryType: "bulk-oem",
  },
];

export const productMap = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<ProductSlug, Product>;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
