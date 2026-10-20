"use client";

import { useId, useState } from "react";
import { recommend, type SelectorPriority, type SelectorUse } from "@/lib/selector";
import { productMap } from "@/content/products";
import { ButtonLink, cx } from "@/components/ui";

const uses: { id: SelectorUse; label: string }[] = [
  { id: "farm", label: "Farm, orchard or nursery" },
  { id: "plantation", label: "Plantation, landscape or terrace garden" },
  { id: "cold-chain", label: "Gel packs or cold-chain packaging" },
  { id: "industrial", label: "Industrial liquids, waste or spills" },
  { id: "hygiene", label: "Diapers, pads or hygiene products" },
];

const priorities: Record<"soil" | "other", { id: SelectorPriority; label: string }[]> = {
  soil: [
    { id: "longevity", label: "Longest field life" },
    { id: "bio-based", label: "Bio-based, faster breakdown" },
    { id: "custom", label: "Own brand or custom specification" },
  ],
  other: [
    { id: "standard", label: "A proven standard grade" },
    { id: "custom", label: "A custom specification I define" },
  ],
};

function Options<T extends string>({ name, legend, options, value, onChange }: { name: string; legend: string; options: { id: T; label: string }[]; value: T | null; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="field-label">{legend}</legend>
      <div className="grid gap-2">
        {options.map((o) => (
          <label key={o.id} className={cx("flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5", value === o.id ? "border-drip-600 bg-drip-50" : "border-gel-300 hover:border-basalt-400")}>
            <input type="radio" name={name} className="accent-drip-600" checked={value === o.id} onChange={() => onChange(o.id)} />
            <span className="font-medium">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ProductSelector() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [use, setUse] = useState<SelectorUse | null>(null);
  const [priority, setPriority] = useState<SelectorPriority | null>(null);
  const soilUse = use === "farm" || use === "plantation";
  const rec = use && priority ? recommend(use, priority) : null;
  const primary = rec ? productMap[rec.primary] : null;

  return (
    <div className="grid overflow-hidden rounded-lg border border-gel-300 bg-white md:grid-cols-2">
      <div className="space-y-6 p-5 sm:p-8">
        <h2 className="text-2xl">Which product fits?</h2>
        <Options
          name={`${uid}-use`}
          legend="1. Where will you use it?"
          options={uses}
          value={use}
          onChange={(v) => {
            setUse(v);
            setPriority(null);
          }}
        />
        {use && <Options name={`${uid}-prio`} legend="2. What matters most?" options={soilUse ? priorities.soil : priorities.other} value={priority} onChange={setPriority} />}
      </div>
      <div className="border-t border-gel-200 bg-gel-50 p-5 sm:p-8 md:border-l md:border-t-0" aria-live="polite">
        {!rec || !primary ? (
          <p className="text-basalt-600">Answer {use ? "one more question" : "two quick questions"} to see a recommendation.</p>
        ) : (
          <div>
            <p className="text-sm font-semibold text-basalt-500">Recommended</p>
            <h3 className="mt-1 text-2xl">{primary.name}</h3>
            <p className="mt-2 text-basalt-700">{rec.reason}</p>
            {rec.alternative && (
              <p className="mt-3 text-[0.95rem] text-basalt-600">
                Also consider <a className="link" href={`/products/${rec.alternative}/`}>{productMap[rec.alternative].name}</a>.
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={`/products/${primary.slug}/`}>View {primary.shortName.toLowerCase()}</ButtonLink>
              <ButtonLink variant="secondary" href={`/products/request-sample/?product=${primary.slug}`}>Request a sample</ButtonLink>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
