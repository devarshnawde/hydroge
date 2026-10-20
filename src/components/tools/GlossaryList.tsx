"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { glossary } from "@/content/glossary";

export function GlossaryList() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return glossary
      .filter((g) => !t || g.term.toLowerCase().includes(t) || g.definition.toLowerCase().includes(t))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q]);

  return (
    <div>
      <div className="relative max-w-md">
        <label htmlFor="gloss-q" className="sr-only">Filter terms</label>
        <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-basalt-500" />
        <input id="gloss-q" className="field pl-9!" placeholder="Filter terms, e.g. CRC, soil" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <p className="mt-3 text-sm text-basalt-500" aria-live="polite">{list.length} of {glossary.length} terms</p>
      {list.length === 0 ? (
        <div className="mt-6 rounded-md bg-white p-5">
          <p className="font-semibold">No terms match “{q}”.</p>
          <p className="mt-1 text-basalt-600">
            Try a shorter word, or <button type="button" className="link" onClick={() => setQ("")}>show all terms</button>.
          </p>
        </div>
      ) : (
        <dl className="mt-6 divide-y divide-gel-300 border-y border-gel-300">
          {list.map((g) => (
            <div key={g.term} className="grid gap-1 py-4 md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="font-semibold text-basalt-900">{g.term}</dt>
              <dd className="text-basalt-700">{g.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
