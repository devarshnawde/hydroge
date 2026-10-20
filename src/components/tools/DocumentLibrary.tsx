"use client";

import Link from "next/link";
import { useState } from "react";
import { FileLock2 } from "lucide-react";
import { products } from "@/content/products";
import type { DocType } from "@/content/types";
import { cx } from "@/components/ui";

const docNames: Record<DocType, string> = { TDS: "Technical Data Sheet", COA: "Certificate of Analysis", SDS: "Safety Data Sheet" };

export function DocumentLibrary({ types }: { types: DocType[] }) {
  const [product, setProduct] = useState<string>("all");
  const rows = products
    .filter((p) => product === "all" || p.slug === product)
    .flatMap((p) => p.documents.filter((d) => types.includes(d)).map((d) => ({ p, d })));

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <label htmlFor="doc-product" className="font-semibold">Product</label>
        <select id="doc-product" className="field sm:max-w-sm" value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="all">All products</option>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>{p.name}</option>
          ))}
        </select>
      </div>
      <ul className="mt-6 divide-y divide-gel-200 rounded-lg border border-gel-300 bg-white">
        {rows.map(({ p, d }) => (
          <li key={p.slug + d} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <FileLock2 aria-hidden className="mt-0.5 size-5 shrink-0 text-basalt-500" />
              <div>
                <p className="font-semibold text-basalt-900">{docNames[d]} — {p.name}</p>
                <p className="text-sm text-basalt-500">
                  {d === "COA" ? "Issued per batch with each order" : "Shared for the grade you are evaluating"}
                </p>
              </div>
            </div>
            <Link
              href={`/contact/?type=technical&product=${p.slug}&documents=${d}`}
              className={cx("inline-flex min-h-11 shrink-0 items-center justify-center rounded-md border border-basalt-800/25 px-4 font-semibold hover:border-basalt-800")}
            >
              Request {d === "COA" ? "CoA" : d}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
