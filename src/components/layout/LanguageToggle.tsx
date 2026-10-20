"use client";

import { useEffect, useState } from "react";
import { Languages } from "lucide-react";
import { cx } from "@/components/ui";

/**
 * English / Hindi / Marathi via Google Website Translate (machine translation).
 * The Google script loads only after a visitor picks Hindi or Marathi.
 */
const langs = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
] as const;

type Code = (typeof langs)[number]["code"];

function readLang(): Code {
  if (typeof document === "undefined") return "en";
  const m = document.cookie.match(/googtrans=\/en\/(hi|mr)/);
  return (m?.[1] as Code) ?? "en";
}

function setCookie(code: Code) {
  const expiry = code === "en" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
  const value = `googtrans=/en/${code}; path=/${expiry}`;
  document.cookie = value;
  const host = location.hostname;
  if (host.includes(".")) document.cookie = `${value}; domain=.${host.replace(/^www\./, "")}`;
}

/** Google Translate wraps text in <font> tags; keep React from crashing on those nodes. */
function patchDomForTranslate() {
  const w = window as unknown as { __shPatched?: boolean };
  if (w.__shPatched) return;
  w.__shPatched = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref) as T;
  };
}

function loadTranslate() {
  if (document.getElementById("gt-script")) return;
  patchDomForTranslate();
  const holder = document.createElement("div");
  holder.id = "gt-el";
  holder.style.display = "none";
  document.body.appendChild(holder);
  (window as unknown as { googleTranslateElementInit: () => void }).googleTranslateElementInit = () => {
    const g = (window as unknown as { google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } } }).google;
    if (g) new g.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "en,hi,mr", autoDisplay: false }, "gt-el");
  };
  const s = document.createElement("script");
  s.id = "gt-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

export function LanguageToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [lang, setLang] = useState<Code>("en");

  useEffect(() => {
    const l = readLang();
    setLang(l);
    if (l !== "en") loadTranslate();
  }, []);

  const choose = (code: Code) => {
    if (code === lang) return;
    setCookie(code);
    location.reload();
  };

  return (
    <div className="flex items-center gap-1.5" translate="no">
      <Languages aria-hidden className={cx("size-4", tone === "dark" ? "text-gel-300" : "text-basalt-500")} />
      <div role="group" aria-label="Language" className="flex">
        {langs.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={lang === l.code}
            onClick={() => choose(l.code)}
            className={cx(
              "min-h-8 rounded px-2 text-[0.9rem] font-semibold",
              lang === l.code
                ? tone === "dark" ? "bg-white text-basalt-900" : "bg-drip-600 text-white"
                : tone === "dark" ? "text-gel-200 hover:text-white" : "text-basalt-700 hover:text-drip-700",
            )}
          >
            {l.label}
          </button>
        ))}
      </div>
      {lang !== "en" && <span className={cx("hidden text-xs sm:inline", tone === "dark" ? "text-gel-300" : "text-basalt-500")}>Auto-translated</span>}
    </div>
  );
}
