import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "what-is-super-absorbent-polymer",
    title: "What is a super absorbent polymer (SAP)?",
    summary: "The material behind hydrogel: what it is made of, why it absorbs so much water, and where it is used.",
    readingMinutes: 5,
    sections: [
      {
        id: "definition",
        heading: "A plastic that drinks",
        body: [
          "A super absorbent polymer is a network of long polymer chains, linked together at points along their length. In the dry state it looks like white sugar or salt. When it meets water, the network swells into a soft gel that can hold hundreds of times its own weight of pure water.",
          "Most commercial SAP is a polyacrylate — sodium polyacrylate for hygiene and industry, potassium polyacrylate for agriculture. Some grades graft these chains onto starch to raise the bio-based content.",
        ],
      },
      {
        id: "why-it-absorbs",
        heading: "Why it absorbs so much",
        body: [
          "The polymer chains carry many charged groups. In water, the counter-ions (sodium or potassium) try to spread out, and water rushes into the network to dilute them — an osmotic pull. The crosslinks stop the chains from dissolving, so instead of dissolving the network swells.",
          "This is also why SAP absorbs much less salty water: when the surrounding liquid is already full of ions, the osmotic pull is weaker.",
        ],
      },
      {
        id: "gel-not-liquid",
        heading: "Water held as a gel, not a puddle",
        body: [
          "Water inside SAP is held loosely enough that plant roots can draw it out, but firmly enough that it does not simply drain away under gravity. In a diaper, it is held firmly enough not to come back out under pressure. The degree of crosslinking decides where on that spectrum a grade sits.",
        ],
      },
      {
        id: "uses",
        heading: "Where SAP is used",
        body: ["The same basic chemistry serves very different industries:"],
        list: [
          "Agriculture and forestry — holding water in the root zone.",
          "Hygiene — absorbent cores in diapers and sanitary pads.",
          "Cold chain — gel packs and ice sheets.",
          "Industry — solidifying liquid waste and blocking water in cables.",
        ],
      },
    ],
    related: { products: ["potassium-polyacrylate", "sodium-polyacrylate"], articles: ["how-hydrogel-works", "sodium-vs-potassium-polyacrylate"] },
  },
  {
    slug: "how-hydrogel-works",
    title: "How agricultural hydrogel works in soil",
    summary: "Absorb, hold, release, repeat — what happens to a granule in the root zone across an irrigation cycle.",
    readingMinutes: 6,
    sections: [
      {
        id: "cycle",
        heading: "The absorb–release cycle",
        body: ["A hydrogel granule placed near roots goes through a simple cycle every time the field is watered:"],
        list: [
          "Absorb: irrigation or rain reaches the granule and it swells into gel within minutes to hours.",
          "Hold: the gel keeps water that would otherwise drain below the roots or evaporate.",
          "Release: as the surrounding soil dries, roots and soil suction draw water back out of the gel.",
          "Repeat: the shrunken granule re-absorbs at the next watering, for many cycles.",
        ],
      },
      {
        id: "placement",
        heading: "Placement decides results",
        body: [
          "Hydrogel only helps where water reaches it and roots can reach it. In drip systems that means the wetting zone under each dripper; in field crops, the furrow or bed with the basal fertiliser; for trees, the planting pit or holes at the canopy edge.",
          "Granules on the surface do little and are broken down by sunlight. Always cover them with soil.",
        ],
      },
      {
        id: "soil-types",
        heading: "Which soils benefit most",
        body: [
          "Light, sandy and murrum soils that drain quickly benefit most. Heavy black cotton soils already hold a lot of water, so lower rates are used and the main benefit is buffering the dry gaps rather than adding capacity.",
        ],
      },
      {
        id: "what-it-is-not",
        heading: "What hydrogel does not do",
        body: [
          "Hydrogel does not create water. It cannot rescue a crop when there is no irrigation or rain at all, and it is not a fertiliser. It is one water-management tool, working best alongside mulching, organic matter and good irrigation scheduling.",
        ],
      },
    ],
    related: { products: ["potassium-polyacrylate"], articles: ["absorption-under-different-water-conditions", "what-is-super-absorbent-polymer"] },
  },
  {
    slug: "sodium-vs-potassium-polyacrylate",
    title: "Sodium vs potassium polyacrylate",
    summary: "Same backbone, different counter-ion — and why that decides whether a polymer belongs in soil.",
    readingMinutes: 4,
    sections: [
      {
        id: "difference",
        heading: "The one-atom difference",
        body: [
          "Both are cross-linked polyacrylates. The difference is the counter-ion held on the chain: sodium (Na⁺) or potassium (K⁺). That choice changes little about absorption in pure water, but a lot about what the polymer leaves behind.",
        ],
      },
      {
        id: "soil",
        heading: "Why soil needs potassium",
        body: [
          "Sodium released into soil disperses clay particles, which damages soil structure and drainage over time — the problem known as sodicity. Potassium is a plant nutrient and does not cause that damage. For repeated agricultural use, potassium polyacrylate is the appropriate choice.",
        ],
      },
      {
        id: "industry",
        heading: "Why industry uses sodium",
        body: [
          "Sodium polyacrylate is produced at very large scale for hygiene products, which makes it cost-effective and available in tightly specified grades. In a diaper core, gel pack or solidified waste drum, the sodium never meets a field.",
        ],
      },
    ],
    related: { products: ["potassium-polyacrylate", "sodium-polyacrylate"], articles: ["synthetic-vs-starch-based-hydrogel"] },
  },
  {
    slug: "synthetic-vs-starch-based-hydrogel",
    title: "Synthetic vs starch-based hydrogel",
    summary: "Field life, absorption and biodegradation — the honest trade-offs between the two families.",
    readingMinutes: 4,
    sections: [
      {
        id: "families",
        heading: "Two families",
        body: [
          "Fully synthetic hydrogels are cross-linked polyacrylates. Starch-based and starch-grafted hydrogels attach absorbent chains to a starch backbone, or use modified starch as the network itself.",
        ],
      },
      {
        id: "tradeoffs",
        heading: "The trade-offs",
        body: ["In general terms:"],
        list: [
          "Field life: synthetic grades usually last longer in soil.",
          "Absorption: synthetic grades usually absorb more per gram.",
          "Breakdown: the starch portion biodegrades; polyacrylate segments break down far more slowly.",
          "Consistency: natural starch raw material can vary more between batches.",
        ],
      },
      {
        id: "claims",
        heading: "Reading biodegradation claims",
        body: [
          "\"Biodegradable\" means little without a test method, conditions and timeframe. Ask which standard was used, whether the test was in soil or compost, and what percentage degraded over what period. Sarovar shares composition and test evidence for its starch-based grades on request.",
        ],
      },
    ],
    related: { products: ["starch-based-hydrogel", "potassium-polyacrylate"], articles: ["sodium-vs-potassium-polyacrylate"] },
  },
  {
    slug: "crosslinking-gel-strength-particle-size",
    title: "Crosslinking, gel strength & particle size",
    summary: "The three dials that decide how an SAP behaves — and how to specify them.",
    readingMinutes: 5,
    sections: [
      {
        id: "crosslinking",
        heading: "Crosslink density",
        body: [
          "Crosslinks are the bridges between polymer chains. Fewer crosslinks let the network stretch further, so it absorbs more but forms a softer gel. More crosslinks make a firmer gel that absorbs less. Surface crosslinking — a harder shell on each particle — is used in hygiene grades to keep absorption high under pressure.",
        ],
      },
      {
        id: "gel-strength",
        heading: "Gel strength and gel blocking",
        body: [
          "A soft gel can collapse into a layer that stops liquid reaching the particles behind it. This is gel blocking. In hygiene cores and in soil, firmer gel keeps pathways open.",
        ],
      },
      {
        id: "particle-size",
        heading: "Particle size",
        body: [
          "Fine particles swell faster but are dusty and more prone to gel blocking. Coarse granules swell more slowly and suit soil application and broadcasting equipment. Specify a size range (for example 0.5–2.0 mm) rather than a single value, and ask for the distribution on the CoA.",
        ],
      },
      {
        id: "measures",
        heading: "How these are measured",
        body: ["Common measures you will see on a data sheet:"],
        list: [
          "Free swell capacity — total absorption without load (g/g).",
          "Centrifuge retention capacity (CRC) — water kept after spinning (g/g).",
          "Absorption under load (AUL) — absorption against a weight, e.g. 0.3 or 0.7 psi.",
          "Particle size distribution — share of particles in each sieve fraction.",
        ],
      },
    ],
    related: { products: ["custom-crosslinked-sap", "sodium-polyacrylate"], articles: ["what-is-super-absorbent-polymer"] },
  },
  {
    slug: "absorption-under-different-water-conditions",
    title: "Absorption under different water conditions",
    summary: "Why the same hydrogel absorbs less in borewell, saline or hard water — and what to do about it.",
    readingMinutes: 4,
    sections: [
      {
        id: "lab-vs-field",
        heading: "Lab numbers vs field water",
        body: [
          "Headline absorption figures are measured in deionised water. Field water carries dissolved salts, and every SAP absorbs less as salt content rises. A grade that absorbs 400 g/g in deionised water may absorb a fraction of that in saline water.",
        ],
      },
      {
        id: "hardness",
        heading: "Hard water and calcium",
        body: [
          "Calcium and magnesium (water hardness) reduce absorption more strongly than sodium because each ion bridges two charged sites on the polymer. Borewell water in parts of Maharashtra can be hard enough for this to matter.",
        ],
      },
      {
        id: "fertiliser",
        heading: "Fertiliser in the root zone",
        body: [
          "Concentrated fertiliser around a granule temporarily raises the salt content of soil water and lowers absorption. Mixing hydrogel with basal fertiliser is still common practice for even spreading; it is the steady-state soil water that matters.",
        ],
      },
      {
        id: "what-to-do",
        heading: "What to do",
        body: ["If your irrigation water is saline or hard:"],
        list: [
          "Share a water test with Sarovar's technical team before choosing a grade or rate.",
          "Expect to use the upper end of the dosage range.",
          "Request a field trial to measure the effect in your own conditions.",
        ],
      },
    ],
    related: { products: ["potassium-polyacrylate"], articles: ["how-hydrogel-works"] },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
