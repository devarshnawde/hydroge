import type { Sector } from "./types";

export const sectors: Sector[] = [
  {
    slug: "agriculture",
    name: "Agriculture, Horticulture & Drip Farming",
    shortName: "Agriculture",
    audience: "Farmers, FPOs, agronomists and agri-input dealers",
    summary:
      "Hold irrigation and rain water in the root zone of fruit, vegetable and spice crops, and stretch the gap between waterings.",
    intro: [
      "Most irrigation water never reaches the plant: it drains below the roots or evaporates from the surface. Hydrogel placed in the root zone catches part of that water and releases it back to the roots as the soil dries.",
      "The benefit is largest where water is scarce or irregular — rainfed farms, light soils, summer crops and drip-irrigated orchards in Maharashtra's drought-prone districts.",
    ],
    topics: [
      { title: "Drip irrigation & root-zone application", body: "Place hydrogel in the wetting zone under each dripper, 10–20 cm deep, so the granules see water every cycle." },
      { title: "Nurseries, seedlings & transplanting", body: "Blend into potting mix or use as a root dip to reduce transplant shock and early mortality." },
      { title: "Field crops & vegetables", body: "Apply with basal fertiliser in the furrow or bed at sowing, then irrigate." },
    ],
    products: ["potassium-polyacrylate", "starch-based-hydrogel", "custom-crosslinked-sap"],
    primaryCta: { label: "Estimate hydrogel for your farm", href: "/knowledge-centre/selection-guide/#calculator" },
  },
  {
    slug: "forestry-landscaping",
    name: "Forestry, Landscaping & Urban Terrace Gardening",
    shortName: "Forestry & landscaping",
    audience: "Forest departments, plantation contractors, landscapers and terrace gardeners",
    summary:
      "Improve sapling survival in plantations and cut watering frequency for landscapes, terraces and containers.",
    intro: [
      "Newly planted saplings fail most often in their first dry season, before roots reach deeper moisture. Hydrogel in the planting pit buys that time.",
      "In cities, terrace gardens and containers dry out quickly in shallow, free-draining mixes. A small amount of hydrogel in the mix keeps moisture available for longer.",
    ],
    topics: [
      { title: "Forestry & plantation establishment", body: "Pit application for afforestation, avenue planting and agroforestry in rainfed sites." },
      { title: "Landscape and urban green spaces", body: "Turf establishment, medians and new landscape beds where watering is irregular." },
      { title: "Terrace gardens & container plants", body: "Mix into potting soil for terrace, balcony and indoor containers." },
      { title: "Nursery substrates & ornamental plants", body: "Substrate blends for polybag and pot nurseries." },
      { title: "Soil moisture management", body: "Combine with mulching and organic matter for the best result." },
    ],
    products: ["potassium-polyacrylate", "starch-based-hydrogel"],
    primaryCta: { label: "Request a plantation quotation", href: "/contact/?type=quote&sector=forestry-landscaping" },
  },
  {
    slug: "cold-chain",
    name: "Cold Chain, Meat Packaging & Ice Gel Packs",
    shortName: "Cold chain",
    audience: "Gel-pack manufacturers, packaging converters and cold-chain logistics firms",
    summary:
      "Gel polymer for reusable ice packs, gel sheets and insulated shippers that keep food and pharma cold without leaks.",
    intro: [
      "Gel packs hold temperature longer than loose ice and stay put when punctured. The polymer choice decides how fast lines can fill, how firm the gel is and how many freeze–thaw cycles a pack survives.",
    ],
    topics: [
      { title: "Reusable gel packs", body: "Pharma, vaccine and medical cold boxes." },
      { title: "Food and meat transport packaging", body: "Sealed packs and sheets for fish, meat and dairy." },
      { title: "Temperature-controlled logistics", body: "Last-mile and long-haul insulated systems." },
      { title: "Insulated shipping and delivery", body: "Grocery and meal-kit e-commerce shippers." },
      { title: "Cold-chain OEM & packaging manufacturers", body: "Bulk polymer with consistent gelling for production lines." },
    ],
    products: ["ice-pack-cold-chain-gel", "sodium-polyacrylate", "custom-crosslinked-sap"],
    primaryCta: { label: "Start a bulk / OEM enquiry", href: "/products/bulk-oem-enquiry/?sector=cold-chain" },
  },
  {
    slug: "industrial",
    name: "Industrial Waste Solidification & Drilling",
    shortName: "Industrial",
    audience: "Waste handlers, drilling contractors, EHS teams and industrial buyers",
    summary:
      "Solidify aqueous liquid waste, manage spills and support drilling-fluid applications with industrial-grade SAP.",
    intro: [
      "Turning a free liquid into a gel makes it easier to store, transport and dispose of. Industrial SAP grades are chosen by gelling speed, capacity in the actual liquid and gel stability.",
      "Every industrial liquid is different: salts, solvents and pH change how much an SAP will absorb. Grade selection should start with a sample test on your liquid.",
    ],
    topics: [
      { title: "Industrial liquid waste solidification", body: "Aqueous sludges, rinse water and medical liquid waste." },
      { title: "Absorbent polymer applications", body: "Absorbent pads, socks and sachets." },
      { title: "Drilling fluids and related applications", body: "Lost-circulation and fluid-management uses (grade-dependent)." },
      { title: "Industrial spill and liquid management", body: "Rapid gelling for containment and clean-up." },
      { title: "Industrial grade selection and handling", body: "Dust control, PPE and storage guidance from the SDS." },
    ],
    products: ["sodium-polyacrylate", "custom-crosslinked-sap"],
    primaryCta: { label: "Request a sample for your liquid", href: "/products/request-sample/?product=sodium-polyacrylate" },
  },
  {
    slug: "personal-hygiene",
    name: "Personal Hygiene & Sanitary Products",
    shortName: "Hygiene",
    audience: "Diaper, sanitary pad and adult-incontinence manufacturers",
    summary:
      "Hygiene-grade SAP for absorbent cores, specified by retention, absorption under load and gel-blocking behaviour.",
    intro: [
      "In an absorbent core, SAP must take up liquid quickly, keep it under the wearer's weight and not form a gel layer that blocks further absorption. These properties are measured, not assumed.",
    ],
    topics: [
      { title: "Sanitary absorbent polymer technologies", body: "Surface-crosslinked SAP for cores." },
      { title: "Disposable hygiene product manufacturing", body: "Grades matched to core design and fluff ratio." },
      { title: "Absorption, retention and gel blocking", body: "CRC, AUL and permeability explained in the Knowledge Centre." },
      { title: "Industrial specifications and quality requirements", body: "Residual monomer, moisture and particle-size distribution on every CoA." },
      { title: "OEM and bulk procurement", body: "Qualification samples, then scheduled bulk supply." },
    ],
    products: ["sodium-polyacrylate", "custom-crosslinked-sap"],
    primaryCta: { label: "Request a qualification sample", href: "/products/request-sample/?product=sodium-polyacrylate&sector=personal-hygiene" },
  },
];

export function getSector(slug: string) {
  return sectors.find((s) => s.slug === slug);
}
