import type { DosageProfile } from "./types";

/**
 * INDICATIVE starting rates for agricultural hydrogel (potassium polyacrylate),
 * in line with ranges commonly published for Indian conditions.
 * Sarovar's agronomy team should confirm or replace these before launch.
 *
 * basis "area"  → min/max are kg per acre
 * basis "plant" → min/max are grams per plant (or per pit)
 */
export const dosageProfiles: DosageProfile[] = [
  { id: "vegetables", label: "Vegetables (onion, tomato, chilli, brinjal)", group: "Field & vegetable crops", basis: "area", min: 1, max: 2, placement: "Mix with basal fertiliser and apply in the furrow or bed at sowing or transplanting." },
  { id: "turmeric-ginger", label: "Turmeric & ginger", group: "Field & vegetable crops", basis: "area", min: 2, max: 3, placement: "Apply in the bed with basal dose at planting, cover with soil, then irrigate." },
  { id: "field-crops", label: "Field crops (soybean, cotton, wheat, pulses)", group: "Field & vegetable crops", basis: "area", min: 1, max: 2, placement: "Drill or broadcast with seed/fertiliser, then incorporate into the top 10 cm." },
  { id: "drip-orchard", label: "Drip-irrigated orchard (wetting-zone band)", group: "Field & vegetable crops", basis: "area", min: 2, max: 4, placement: "Place in a band 10–20 cm deep under the drip line." },
  { id: "grapes", label: "Grapes (per vine)", group: "Orchards & plantations", basis: "plant", min: 5, max: 10, placement: "Ring-place around the vine in the drip wetting zone, 10–15 cm deep." },
  { id: "pomegranate", label: "Pomegranate (per plant)", group: "Orchards & plantations", basis: "plant", min: 10, max: 20, placement: "Apply in 2–4 holes around the plant under the drippers." },
  { id: "banana", label: "Banana (per plant)", group: "Orchards & plantations", basis: "plant", min: 5, max: 10, placement: "Mix into the planting pit soil at planting." },
  { id: "citrus-mango", label: "Citrus & mango (per tree)", group: "Orchards & plantations", basis: "plant", min: 25, max: 50, placement: "New plantings: mix into pit soil. Established trees: place in holes at the canopy drip line." },
  { id: "plantation-pit", label: "Forestry / plantation sapling (per pit)", group: "Orchards & plantations", basis: "plant", min: 10, max: 25, placement: "Mix into the backfill of the planting pit, not the bottom alone." },
  { id: "nursery", label: "Nursery polybag or seedling (per bag)", group: "Nursery, landscape & containers", basis: "plant", min: 1, max: 3, placement: "Blend evenly into the potting mix before filling." },
  { id: "container", label: "Terrace or container plant (per pot, 10–20 L)", group: "Nursery, landscape & containers", basis: "plant", min: 5, max: 10, placement: "Blend into the lower two-thirds of the potting mix." },
];

export const soilFactors = [
  { id: "light", label: "Light — sandy, gravelly, murrum", factor: 1.2, hint: "Drains fast; use the upper end." },
  { id: "medium", label: "Medium — loam, red soil", factor: 1.0, hint: "Use the standard range." },
  { id: "heavy", label: "Heavy — clay, black cotton soil", factor: 0.8, hint: "Holds water already; use the lower end." },
] as const;

export const areaUnits = [
  { id: "acre", label: "Acres", toAcres: 1 },
  { id: "hectare", label: "Hectares", toAcres: 2.4711 },
  { id: "guntha", label: "Guntha", toAcres: 1 / 40 },
] as const;

export const DOSAGE_DISCLAIMER =
  "Indicative starting range only. The right quantity depends on your soil test, irrigation and crop stage — confirm with Sarovar's agronomy team before purchase.";
