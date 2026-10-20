import { areaUnits, dosageProfiles, soilFactors } from "@/content/dosage";
import type { DosageProfile } from "@/content/types";

export type AreaUnit = (typeof areaUnits)[number]["id"];
export type SoilId = (typeof soilFactors)[number]["id"];

export interface CalcInput {
  useId: string;
  soil: SoilId;
  /** area in `unit` when the profile is area-based */
  area?: number;
  unit?: AreaUnit;
  /** plant / pit count when the profile is plant-based */
  plants?: number;
}

export interface CalcResult {
  profile: DosageProfile;
  minKg: number;
  maxKg: number;
  soilFactor: number;
  /** human-readable formula shown to the user */
  formula: string;
  quantityLabel: string;
}

export type CalcOutcome = { ok: true; result: CalcResult } | { ok: false; errors: Record<string, string> };

export const LIMITS = {
  area: { min: 0.01, max: 10000 },
  plants: { min: 1, max: 1_000_000 },
};

export function getProfile(id: string) {
  return dosageProfiles.find((p) => p.id === id);
}

function round(n: number) {
  if (n < 1) return Math.round(n * 100) / 100;
  if (n < 10) return Math.round(n * 10) / 10;
  return Math.round(n);
}

export function formatKg(n: number) {
  return `${round(n).toLocaleString("en-IN")} kg`;
}

export function calculateDosage(input: CalcInput): CalcOutcome {
  const errors: Record<string, string> = {};
  const profile = getProfile(input.useId);
  if (!profile) errors.useId = "Choose a crop or use.";
  const soil = soilFactors.find((s) => s.id === input.soil);
  if (!soil) errors.soil = "Choose your soil type.";

  if (profile?.basis === "area") {
    const unit = areaUnits.find((u) => u.id === input.unit);
    if (!unit) errors.unit = "Choose a unit.";
    const a = input.area;
    if (a === undefined || Number.isNaN(a)) errors.area = "Enter the area to treat.";
    else if (a < LIMITS.area.min || a > LIMITS.area.max)
      errors.area = `Enter an area between ${LIMITS.area.min} and ${LIMITS.area.max.toLocaleString("en-IN")}.`;
  }
  if (profile?.basis === "plant") {
    const n = input.plants;
    if (n === undefined || Number.isNaN(n)) errors.plants = "Enter the number of plants.";
    else if (!Number.isInteger(n)) errors.plants = "Enter a whole number of plants.";
    else if (n < LIMITS.plants.min || n > LIMITS.plants.max)
      errors.plants = `Enter between 1 and ${LIMITS.plants.max.toLocaleString("en-IN")} plants.`;
  }

  if (Object.keys(errors).length || !profile || !soil) return { ok: false, errors };

  let minKg: number;
  let maxKg: number;
  let formula: string;
  let quantityLabel: string;
  if (profile.basis === "area") {
    const unit = areaUnits.find((u) => u.id === input.unit)!;
    const acres = input.area! * unit.toAcres;
    minKg = acres * profile.min * soil.factor;
    maxKg = acres * profile.max * soil.factor;
    quantityLabel = `${input.area!.toLocaleString("en-IN")} ${unit.label.toLowerCase()}`;
    formula = `${round(acres)} acre × ${profile.min}–${profile.max} kg/acre × soil factor ${soil.factor}`;
  } else {
    const n = input.plants!;
    minKg = (n * profile.min * soil.factor) / 1000;
    maxKg = (n * profile.max * soil.factor) / 1000;
    quantityLabel = `${n.toLocaleString("en-IN")} plants`;
    formula = `${n.toLocaleString("en-IN")} plants × ${profile.min}–${profile.max} g × soil factor ${soil.factor} ÷ 1000`;
  }
  return { ok: true, result: { profile, minKg, maxKg, soilFactor: soil.factor, formula, quantityLabel } };
}
