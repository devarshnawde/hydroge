import type { Crop } from "./types";

export const crops: Crop[] = [
  {
    slug: "grapes",
    name: "Grapes",
    group: "Fruit",
    summary: "Steadier root-zone moisture for drip-irrigated vineyards through the dry months.",
    waterStress:
      "Vines are most sensitive to water stress from flowering through berry development. Uneven moisture at that stage is linked to poor berry set, smaller berries and cracking when water returns suddenly.",
    timing: [
      "At planting of new vineyards — mixed into pit or trench soil.",
      "In established vineyards — before the fruit-pruning season, so granules are in place when demand rises.",
    ],
    method: [
      "Make 2–4 holes or a shallow ring 10–15 cm deep under the drippers.",
      "Mix hydrogel with soil or compost, place, cover and irrigate.",
      "Keep granules off the surface; sunlight degrades them.",
    ],
    dosageUse: "grapes",
  },
  {
    slug: "pomegranate",
    name: "Pomegranate",
    group: "Fruit",
    summary: "Root-zone moisture buffering for pomegranate in light and murrum soils.",
    waterStress:
      "Pomegranate tolerates drought but fruit quality does not. Wide swings between dry and wet soil are a known trigger for fruit cracking.",
    timing: ["At planting, in the pit backfill.", "For bearing orchards, before the chosen bahar (flowering season)."],
    method: [
      "Apply in 2–4 holes around each plant within the drip wetting zone.",
      "Cover with soil and irrigate immediately.",
    ],
    dosageUse: "pomegranate",
  },
  {
    slug: "banana",
    name: "Banana",
    group: "Fruit",
    summary: "Support early establishment of tissue-culture and sucker plantings.",
    waterStress:
      "Banana has shallow roots and a high water demand; young plants suffer quickly when irrigation is missed in summer.",
    timing: ["At planting, mixed into pit soil.", "Optional top-up in the first summer after planting."],
    method: ["Mix with the soil used to fill the planting pit.", "Irrigate after planting so granules swell."],
    dosageUse: "banana",
  },
  {
    slug: "citrus-mango",
    name: "Citrus & Mango",
    group: "Fruit",
    summary: "Better sapling survival and steadier moisture for orchard trees.",
    waterStress:
      "Young citrus and mango trees fail most in their first dry season. In bearing trees, stress during fruit set increases fruit drop.",
    timing: ["New plantings: in the pit at planting.", "Established trees: before the dry season, at the canopy drip line."],
    method: [
      "For new plants, mix into the pit backfill.",
      "For established trees, make 4–6 holes at the canopy edge, place hydrogel mixed with soil, cover and irrigate.",
    ],
    dosageUse: "citrus-mango",
  },
  {
    slug: "vegetables",
    name: "Vegetables",
    group: "Vegetable",
    summary: "Even moisture for onion, tomato, chilli and other vegetables between irrigations.",
    waterStress:
      "Vegetables have shallow roots and respond quickly to short dry spells — with flower drop, smaller fruit or splitting.",
    timing: ["At sowing or transplanting, with the basal fertiliser dose."],
    method: ["Mix with basal fertiliser or sand for even spread.", "Apply in the furrow or bed, cover and irrigate."],
    dosageUse: "vegetables",
  },
  {
    slug: "turmeric-ginger",
    name: "Turmeric & Ginger",
    group: "Spice",
    summary: "Moisture retention in raised beds for long-duration rhizome crops.",
    waterStress:
      "Rhizome crops are planted before the monsoon and face dry gaps between rains and irrigations in early growth.",
    timing: ["At planting, with the basal dose in the bed."],
    method: ["Spread in the bed with basal fertiliser, incorporate lightly, plant and irrigate."],
    dosageUse: "turmeric-ginger",
  },
  {
    slug: "drip-irrigation",
    name: "Drip Irrigation & Root-Zone Application",
    group: "Practice",
    summary: "How to place hydrogel so that drip water actually reaches it.",
    waterStress:
      "Drip delivers water to a small wetting zone. Hydrogel outside that zone never swells, so placement matters more than quantity.",
    timing: ["Before the dry season or at planting, while laterals can be lifted."],
    method: [
      "Identify the wetting zone under each dripper.",
      "Place hydrogel in a band or holes 10–20 cm deep inside that zone.",
      "Run the system immediately after placement.",
    ],
    dosageUse: "drip-orchard",
  },
  {
    slug: "nurseries-transplanting",
    name: "Nurseries, Seedlings & Transplanting",
    group: "Practice",
    summary: "Lower transplant shock and fewer seedling losses.",
    waterStress:
      "Seedlings in polybags and trays dry out within hours in summer, and transplant shock is largely a water problem.",
    timing: ["When preparing the potting mix.", "As a root dip at transplanting."],
    method: [
      "Blend dry hydrogel evenly into the mix before filling bags or trays.",
      "For a root dip, pre-swell a small quantity in water to a slurry and dip roots before planting.",
    ],
    dosageUse: "nursery",
  },
];

export function getCrop(slug: string) {
  return crops.find((c) => c.slug === slug);
}
