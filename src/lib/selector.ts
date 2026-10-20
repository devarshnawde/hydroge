import type { ProductSlug } from "@/content/types";

export type SelectorUse = "farm" | "plantation" | "cold-chain" | "industrial" | "hygiene";
export type SelectorPriority = "longevity" | "bio-based" | "standard" | "custom";

export interface Recommendation {
  primary: ProductSlug;
  alternative?: ProductSlug;
  reason: string;
}

export function recommend(use: SelectorUse, priority: SelectorPriority): Recommendation {
  if (priority === "custom")
    return { primary: "custom-crosslinked-sap", reason: "You need values outside standard grades, so a custom-crosslinked grade developed to your specification fits best." };
  switch (use) {
    case "farm":
    case "plantation":
      if (priority === "bio-based")
        return { primary: "starch-based-hydrogel", alternative: "potassium-polyacrylate", reason: "A starch-based grade raises bio-based content and breaks down faster, with a shorter field life than potassium polyacrylate." };
      return { primary: "potassium-polyacrylate", alternative: "starch-based-hydrogel", reason: "Potassium polyacrylate is made for soil: it holds water over several seasons and adds no sodium." };
    case "cold-chain":
      return { primary: "ice-pack-cold-chain-gel", alternative: "sodium-polyacrylate", reason: "Gel-pack grade polymer gels quickly on filling lines and stays stable through freeze–thaw cycles." };
    case "industrial":
      return { primary: "sodium-polyacrylate", alternative: "custom-crosslinked-sap", reason: "Industrial sodium polyacrylate gives high capacity and fast gelling for solidification and spill control." };
    case "hygiene":
      return { primary: "sodium-polyacrylate", alternative: "custom-crosslinked-sap", reason: "Hygiene-grade sodium polyacrylate is specified by retention and absorption under load for absorbent cores." };
  }
}
