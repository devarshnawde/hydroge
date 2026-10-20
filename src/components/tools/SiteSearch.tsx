"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, X } from "lucide-react";
import { buildIndex, search } from "@/lib/search";
import { cx } from "@/components/ui";

const suggestions = ["Grapes", "Calculator", "Sodium polyacrylate", "SDS", "Dealer"];

export function SiteSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const index = useMemo(() => buildIndex(), []);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const listId = useId();
  const results = useMemo(() => search(index, q), [index, q]);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement;
      setQ("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [q]);

  if (!open) return null;

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    } else if (e.key === "Tab") {
      // keep focus inside the dialog
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("input, button, a[href]");
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-basalt-900/50 px-3 pt-[8vh] sm:pt-[12vh]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-label="Search the site" onKeyDown={onKeyDown} className="w-full max-w-xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gel-200 px-4">
          <Search aria-hidden className="size-5 shrink-0 text-basalt-500" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products, crops, articles…"
            className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-basalt-400"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
          />
          <button type="button" onClick={onClose} className="flex size-9 shrink-0 items-center justify-center rounded-md hover:bg-gel-100" aria-label="Close search">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!q.trim() && (
            <div className="p-3">
              <p className="text-sm text-basalt-500">Try</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="rounded-md border border-gel-300 px-3 py-1.5 text-[0.95rem] hover:border-drip-600 hover:text-drip-700">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {q.trim() && results.length === 0 && (
            <div className="p-4">
              <p className="font-semibold">No pages match “{q}”.</p>
              <p className="mt-1 text-basalt-600">
                Check the spelling, try a crop or product name, or{" "}
                <button type="button" className="link" onClick={() => go(`/contact/?type=general&message=${encodeURIComponent(`I was looking for: ${q}`)}`)}>
                  ask our team
                </button>
                .
              </p>
            </div>
          )}
          {results.length > 0 && (
            <ul id={listId} role="listbox" aria-label="Results">
              {results.map((r, i) => (
                <li
                  key={r.href}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r.href)}
                  className={cx("flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5", i === active && "bg-drip-50")}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-basalt-900">{r.title}</span>
                    <span className="text-sm text-basalt-500">{r.kind}</span>
                  </span>
                  {i === active && <CornerDownLeft aria-hidden className="size-4 shrink-0 text-drip-600" />}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
