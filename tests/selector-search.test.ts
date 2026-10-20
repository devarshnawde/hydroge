import { describe, expect, it } from "vitest";
import { recommend } from "@/lib/selector";
import { buildIndex, search } from "@/lib/search";

describe("recommend", () => {
  it("routes farms to potassium polyacrylate and bio-based to starch", () => {
    expect(recommend("farm", "standard").primary).toBe("potassium-polyacrylate");
    expect(recommend("farm", "bio-based").primary).toBe("starch-based-hydrogel");
  });
  it("routes industry, hygiene, cold chain and custom", () => {
    expect(recommend("industrial", "standard").primary).toBe("sodium-polyacrylate");
    expect(recommend("hygiene", "longevity").primary).toBe("sodium-polyacrylate");
    expect(recommend("cold-chain", "standard").primary).toBe("ice-pack-cold-chain-gel");
    expect(recommend("hygiene", "custom").primary).toBe("custom-crosslinked-sap");
  });
});

describe("search", () => {
  const index = buildIndex();
  it("has unique hrefs", () => {
    expect(new Set(index.map((e) => e.href)).size).toBe(index.length);
  });
  it("finds crop guides and products", () => {
    expect(search(index, "pomegranate")[0].href).toBe("/applications/agriculture/pomegranate/");
    expect(search(index, "sodium")[0].href).toBe("/products/sodium-polyacrylate/");
  });
  it("expands document acronyms", () => {
    expect(search(index, "sds").some((e) => e.href === "/products/safety-data-sheets/")).toBe(true);
  });
  it("returns nothing for blank or nonsense queries", () => {
    expect(search(index, "   ")).toEqual([]);
    expect(search(index, "zzqx")).toEqual([]);
  });
});
