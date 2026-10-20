import { describe, expect, it } from "vitest";
import { calculateDosage } from "@/lib/calculator";

describe("calculateDosage", () => {
  it("computes an area-based range with soil factor", () => {
    const r = calculateDosage({ useId: "vegetables", soil: "light", area: 2, unit: "acre" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.result.minKg).toBeCloseTo(2 * 1 * 1.2);
      expect(r.result.maxKg).toBeCloseTo(2 * 2 * 1.2);
    }
  });
  it("converts hectares and guntha to acres", () => {
    const ha = calculateDosage({ useId: "vegetables", soil: "medium", area: 1, unit: "hectare" });
    const g = calculateDosage({ useId: "vegetables", soil: "medium", area: 40, unit: "guntha" });
    expect(ha.ok && ha.result.minKg).toBeCloseTo(2.4711);
    expect(g.ok && g.result.minKg).toBeCloseTo(1);
  });
  it("computes a per-plant range in kg", () => {
    const r = calculateDosage({ useId: "pomegranate", soil: "heavy", plants: 400 });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.result.minKg).toBeCloseTo((400 * 10 * 0.8) / 1000);
      expect(r.result.maxKg).toBeCloseTo((400 * 20 * 0.8) / 1000);
    }
  });
  it("rejects missing, zero and negative area", () => {
    for (const area of [undefined, 0, -3, Number.NaN]) {
      const r = calculateDosage({ useId: "vegetables", soil: "medium", area, unit: "acre" });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errors.area).toBeTruthy();
    }
  });
  it("rejects fractional plant counts and unknown uses", () => {
    const r = calculateDosage({ useId: "grapes", soil: "medium", plants: 10.5 });
    expect(r.ok).toBe(false);
    const u = calculateDosage({ useId: "nope", soil: "medium", plants: 10 });
    expect(!u.ok && u.errors.useId).toBeTruthy();
  });
});
