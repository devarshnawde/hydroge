"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, MessageCircle, Phone, Search, X } from "lucide-react";
import { site } from "@/content/site";
import { LanguageToggle } from "./LanguageToggle";
import { mainNav } from "@/content/navigation";
import { cx } from "@/components/ui";
import { SiteSearch } from "@/components/tools/SiteSearch";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const closeAll = useCallback(() => {
    setOpen(null);
    setDrawer(false);
  }, []);

  // close menus on navigation
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // outside click + Escape for mega menu
  useEffect(() => {
    if (open === null) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerRefs.current[open]?.focus();
        setOpen(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // "/" opens search anywhere except while typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // lock scroll for the mobile drawer
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow">
        Skip to content
      </a>
      <div className="border-b border-gel-200 bg-gel-50 text-[0.9rem]">
        <div className="wrap flex min-h-10 items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-basalt-700" translate="no">
            <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 font-semibold hover:text-drip-700">
              <Phone aria-hidden className="size-3.5" />
              <span className="hidden min-[420px]:inline">{site.contact.phone}</span>
              <span className="min-[420px]:hidden">Call</span>
            </a>
            <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-drip-700">
              <MessageCircle aria-hidden className="size-3.5" /> WhatsApp
            </a>
            <a href={`mailto:${site.contact.email}`} className="hidden items-center gap-1.5 hover:text-drip-700 md:flex">
              <Mail aria-hidden className="size-3.5" /> {site.contact.email}
            </a>
          </div>
          <LanguageToggle />
        </div>
      </div>
      <div ref={navRef} className="sticky top-0 z-40 border-b border-gel-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="wrap flex h-16 items-center gap-4 lg:h-[4.5rem]">
          <Link href="/" className="mr-auto shrink-0 lg:mr-6" aria-label="Sarovar Hydrogel home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {mainNav.map((g, i) => (
                <li key={g.label}>
                  <button
                    ref={(el) => {
                      triggerRefs.current[i] = el;
                    }}
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={`mega-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    className={cx(
                      "flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-[0.97rem] xl:px-3 font-semibold [font-stretch:92%] transition-colors",
                      open === i || isActive(g.href) ? "text-drip-700" : "text-basalt-800 hover:text-drip-700",
                    )}
                  >
                    {g.label}
                    <ChevronDown aria-hidden className={cx("size-4 transition-transform", open === i && "rotate-180")} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex min-h-11 items-center gap-2 rounded-md border border-gel-300 bg-gel-50 px-3 text-basalt-600 hover:border-basalt-400 hover:text-basalt-900"
              aria-label="Search the site"
            >
              <Search aria-hidden className="size-4" />
              <span className="hidden text-[0.95rem] xl:inline">Search</span>
              <kbd className="hidden rounded border border-gel-300 bg-white px-1.5 text-xs text-basalt-500 xl:inline">/</kbd>
            </button>
            <Link
              href="/contact/"
              className="hidden min-h-11 items-center rounded-md bg-drip-600 px-4 font-semibold text-white [font-stretch:92%] hover:bg-drip-700 sm:inline-flex"
            >
              Enquire
            </Link>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-md text-basalt-900 hover:bg-gel-100 lg:hidden"
              aria-expanded={drawer}
              aria-controls="mobile-nav"
              aria-label={drawer ? "Close menu" : "Open menu"}
              onClick={() => setDrawer((d) => !d)}
            >
              {drawer ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        {mainNav.map((g, i) => (
          <div
            key={g.label}
            id={`mega-${i}`}
            hidden={open !== i}
            className="absolute inset-x-0 top-full hidden border-b border-gel-200 bg-white shadow-[0_18px_40px_-24px_rgba(42,34,29,0.45)] lg:block"
          >
            <div className="wrap grid grid-cols-[17rem_1fr] gap-10 py-8">
              <div className="border-r border-gel-200 pr-8">
                <p className="text-xl font-bold text-basalt-900 [font-stretch:88%]">{g.label}</p>
                <p className="mt-2 text-basalt-600">{g.intro}</p>
                <Link href={g.href} className="link mt-4 inline-block font-semibold">
                  {g.label === "About" ? "About Sarovar" : `All ${g.label.toLowerCase()}`}
                </Link>
              </div>
              <div className={cx("grid gap-8", g.columns.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
                {g.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="mb-2 text-sm font-semibold text-basalt-500">{col.heading}</p>
                    <ul className={cx("grid gap-x-6", col.links.length > 7 && g.columns.length === 1 && "grid-cols-2")}>
                      {col.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="block rounded-md px-2 py-1.5 -mx-2 hover:bg-gel-100">
                            <span className="font-semibold text-basalt-900">{l.label}</span>
                            {l.description && <span className="block text-sm text-basalt-500">{l.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!drawer}
        className="fixed inset-x-0 bottom-0 top-0 z-30 overflow-y-auto bg-white pt-[6.75rem] lg:hidden"
      >
        <nav aria-label="Main mobile" className="wrap py-4">
          {mainNav.map((g) => (
            <details key={g.label} className="group border-b border-gel-200">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-semibold [font-stretch:92%] [&::-webkit-details-marker]:hidden">
                {g.label}
                <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pb-4">
                <li>
                  <Link href={g.href} className="block py-2 font-semibold text-drip-700">
                    {g.label === "About" ? "About Sarovar" : `All ${g.label.toLowerCase()}`}
                  </Link>
                </li>
                {g.columns.flatMap((c) => c.links).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-2 text-basalt-700">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="mt-6 grid gap-3">
            <Link href="/contact/" className="flex min-h-12 items-center justify-center rounded-md bg-drip-600 font-semibold text-white">
              Enquire
            </Link>
            <Link href="/videos/" className="flex min-h-12 items-center justify-center rounded-md border border-basalt-800/25 font-semibold">
              Videos & demonstrations
            </Link>
          </div>
          <div className="mt-6 flex flex-col gap-4 border-t border-gel-200 pt-6">
            <LanguageToggle />
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-basalt-700" translate="no">
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5"><Phone aria-hidden className="size-4" />{site.contact.phone}</a>
              <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5"><MessageCircle aria-hidden className="size-4" />WhatsApp</a>
            </div>
          </div>
        </nav>
      </div>

      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
