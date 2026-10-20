"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FileText, X } from "lucide-react";
import { products } from "@/content/products";
import { sectors } from "@/content/applications";
import type { SectorSlug } from "@/content/types";
import { cx, Tag } from "@/components/ui";

export function ProductCatalogue() {
  return (
    <Suspense fallback={<CatalogueList sector={null} />}>
      <WithParams />
    </Suspense>
  );
}

function WithParams() {
  const params = useSearchParams();
  const s = params.get("sector");
  const sector = sectors.some((x) => x.slug === s) ? (s as SectorSlug) : null;
  return <CatalogueList sector={sector} interactive />;
}

function CatalogueList({ sector, interactive = false }: { sector: SectorSlug | null; interactive?: boolean }) {
  const router = useRouter();
  const list = sector ? products.filter((p) => p.sectors.includes(sector)) : products;
  const setSector = (v: SectorSlug | null) => router.replace(v ? `/products/?sector=${v}` : "/products/", { scroll: false });

  return (
    <div>
      <div role="group" aria-label="Filter by industry" className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[0.95rem] font-semibold text-basalt-600">Filter by industry</span>
        {[{ slug: null, shortName: "All products" } as const, ...sectors].map((s) => (
          <button
            key={s.slug ?? "all"}
            type="button"
            disabled={!interactive}
            aria-pressed={sector === s.slug}
            onClick={() => setSector(s.slug)}
            className={cx(
              "min-h-10 rounded-md border px-3 text-[0.95rem] font-medium transition-colors",
              sector === s.slug ? "border-basalt-800 bg-basalt-800 text-white" : "border-gel-300 bg-white hover:border-basalt-500",
            )}
          >
            {s.shortName}
          </button>
        ))}
        {sector && (
          <button type="button" onClick={() => setSector(null)} className="ml-1 inline-flex items-center gap-1 text-[0.95rem] text-drip-700 hover:underline">
            <X aria-hidden className="size-4" /> Clear filter
          </button>
        )}
      </div>
      <p className="mt-4 text-sm text-basalt-500" aria-live="polite">
        Showing {list.length} of {products.length} product lines{sector && ` for ${sectors.find((x) => x.slug === sector)?.shortName.toLowerCase()}`}
      </p>

      <ul className="mt-4 divide-y divide-gel-300 border-y border-gel-300">
        {list.map((p) => (
          <li key={p.slug} className="grid gap-4 py-7 md:grid-cols-[1fr_15rem] md:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone={p.sectors.includes("agriculture") ? "vine" : "drip"}>{p.grade}</Tag>
                {p.biodegradable === "Partly" && <Tag tone="granule">Starch-based</Tag>}
              </div>
              <h3 className="mt-2 text-2xl">
                <Link href={`/products/${p.slug}/`} className="hover:text-drip-700 hover:underline underline-offset-4">
                  {p.name}
                </Link>
              </h3>
              <p className="mt-1 font-medium text-basalt-700">{p.tagline}</p>
              <p className="mt-2 max-w-2xl text-basalt-600">{p.summary}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
                <Link href={`/products/${p.slug}/`} className="link font-semibold">Specifications & uses</Link>
                <Link href={`/products/request-sample/?product=${p.slug}`} className="link">Request a sample</Link>
                <Link href={`/products/compare-sap/?products=${p.slug}`} className="link">Compare</Link>
              </div>
            </div>
            <dl className="grid grid-cols-2 content-start gap-x-4 gap-y-3 text-[0.93rem] md:grid-cols-1">
              <div>
                <dt className="text-basalt-500">Chemistry</dt>
                <dd className="font-medium">{p.chemistry}</dd>
              </div>
              <div>
                <dt className="text-basalt-500">Forms</dt>
                <dd className="font-medium">{p.forms.join(", ")}</dd>
              </div>
              <div className="col-span-2 md:col-span-1">
                <dt className="text-basalt-500">Documents</dt>
                <dd className="flex items-center gap-1.5 font-medium">
                  <FileText aria-hidden className="size-4 text-basalt-500" /> {p.documents.map((d) => (d === "COA" ? "CoA" : d)).join(", ")} on request
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
