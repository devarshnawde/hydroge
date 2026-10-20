"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { products } from "@/content/products";
import type { Product, ProductSlug } from "@/content/types";
import { cx } from "@/components/ui";

const rows: { label: string; get: (p: Product) => string }[] = [
  { label: "Chemistry", get: (p) => p.chemistry },
  { label: "Grade", get: (p) => p.grade },
  { label: "Forms", get: (p) => p.forms.join(", ") },
  { label: "Best for", get: (p) => p.compare.bestFor },
  { label: "Use in soil", get: (p) => p.compare.soilUse },
  { label: "Saline / hard water", get: (p) => p.compare.salinity },
  { label: "Working life", get: (p) => p.compare.longevity },
  { label: "Biodegradable", get: (p) => p.biodegradable },
  { label: "Customisation", get: (p) => p.compare.customisation },
  { label: "Documents", get: (p) => p.documents.map((d) => (d === "COA" ? "CoA" : d)).join(", ") },
];

const MAX = 3;
const DEFAULT: ProductSlug[] = ["potassium-polyacrylate", "sodium-polyacrylate", "starch-based-hydrogel"];

export function CompareTable() {
  return (
    <Suspense fallback={<Table selected={DEFAULT} />}>
      <WithParams />
    </Suspense>
  );
}

function WithParams() {
  const params = useSearchParams();
  const fromUrl = (params.get("products") ?? "")
    .split(",")
    .filter((s): s is ProductSlug => products.some((p) => p.slug === s));
  const initial = fromUrl.length ? Array.from(new Set([...fromUrl, ...DEFAULT])).slice(0, Math.max(2, Math.min(MAX, fromUrl.length + 1))) : DEFAULT;
  return <Table selected={initial} interactive />;
}

function Table({ selected: initial, interactive = false }: { selected: ProductSlug[]; interactive?: boolean }) {
  const [selected, setSelected] = useState<ProductSlug[]>(initial);
  const [notice, setNotice] = useState("");
  useEffect(() => setSelected(initial), [initial.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (slug: ProductSlug) => {
    setNotice("");
    if (selected.includes(slug)) {
      if (selected.length <= 2) return setNotice("Keep at least two products to compare.");
      setSelected(selected.filter((s) => s !== slug));
    } else {
      if (selected.length >= MAX) return setNotice("You can compare up to three products. Remove one first.");
      setSelected([...selected, slug]);
    }
  };
  const cols = products.filter((p) => selected.includes(p.slug));

  return (
    <div>
      <fieldset>
        <legend className="field-label">Choose two or three products</legend>
        <div className="flex flex-wrap gap-2">
          {products.map((p) => {
            const on = selected.includes(p.slug);
            return (
              <label key={p.slug} className={cx("flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2", on ? "border-drip-600 bg-drip-50" : "border-gel-300 bg-white hover:border-basalt-400")}>
                <input type="checkbox" className="accent-drip-600" checked={on} disabled={!interactive} onChange={() => toggle(p.slug)} />
                <span className="font-medium">{p.name}</span>
              </label>
            );
          })}
        </div>
        <p className="mt-2 min-h-6 text-[0.95rem] text-granule-700" aria-live="polite">{notice}</p>
      </fieldset>

      <div className="mt-2 overflow-x-auto rounded-lg border border-gel-300 bg-white">
        <table className="w-full min-w-[40rem] border-collapse text-left text-[0.96rem]">
          <caption className="sr-only">Comparison of selected Sarovar SAP products</caption>
          <thead>
            <tr className="border-b-2 border-basalt-800">
              <th scope="col" className="sticky left-0 w-44 bg-white p-4 font-semibold text-basalt-500">Attribute</th>
              {cols.map((p) => (
                <th key={p.slug} scope="col" className="p-4 align-bottom">
                  <Link href={`/products/${p.slug}/`} className="text-lg font-bold text-basalt-900 [font-stretch:90%] hover:text-drip-700 hover:underline">
                    {p.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-gel-200 last:border-0">
                <th scope="row" className="sticky left-0 bg-white p-4 font-semibold text-basalt-700">{r.label}</th>
                {cols.map((p) => (
                  <td key={p.slug} className="p-4 align-top text-basalt-800">{r.get(p)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="sticky left-0 bg-white p-4" />
              {cols.map((p) => (
                <td key={p.slug} className="p-4">
                  <Link className="link font-semibold" href={`/products/request-sample/?product=${p.slug}`}>Request a sample</Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
