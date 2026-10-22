import Link from "next/link";
import { aboutLinks, contactLinks, legalLinks, partnerLinks } from "@/content/navigation";
import { products } from "@/content/products";
import { sectors } from "@/content/applications";
import { site } from "@/content/site";
import { Logo } from "./Logo";

const cols = [
  { heading: "Products", links: [...products.map((p) => ({ label: p.name, href: `/products/${p.slug}/` })), { label: "Compare products", href: "/products/compare-sap/" }] },
  { heading: "Applications", links: sectors.map((s) => ({ label: s.shortName, href: `/applications/${s.slug}/` })) },
  {
    heading: "Learn",
    links: [
      { label: "Knowledge Centre", href: "/knowledge-centre/" },
      { label: "Selection guide & calculator", href: "/knowledge-centre/selection-guide/" },
      { label: "Research & field evidence", href: "/research/" },
      { label: "Videos & demonstrations", href: "/videos/" },
      { label: "Glossary", href: "/knowledge-centre/glossary/" },
      { label: "Blog", href: "/blog/" },
    ],
  },
  { heading: "Partners", links: partnerLinks.slice(0, 4) },
  { heading: "Contact", links: contactLinks },
  { heading: "Company", links: aboutLinks.slice(0, 5) },
];

export function Footer() {
  return (
    <footer className="bg-basalt-900 text-gel-200">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[18rem_1fr]">
          <div>
            <Logo inverted />
            <p className="mt-5 text-[0.95rem] text-gel-300">
              {site.brand} is a brand of {site.legalName}, part of {site.group}, {site.city}, {site.state}. Promoted since {site.since}.
            </p>
            <ul className="mt-4 space-y-1.5 text-[0.95rem]" translate="no">
              <li><a className="text-white hover:underline" href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a></li>
              <li><a className="text-white hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>
              <li><a className="text-white hover:underline" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            </ul>
            <Link href="/contact/" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-gel-100 px-4 font-semibold text-basalt-900 hover:bg-white">
              Send an enquiry
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 2xl:grid-cols-6">
            {cols.map((c) => (
              <div key={c.heading}>
                <p className="font-semibold text-white [font-stretch:92%]">{c.heading}</p>
                <ul className="mt-3 space-y-2 text-[0.93rem]">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-gel-300 hover:text-white hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-gel-300 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
