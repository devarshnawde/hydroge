import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ChevronRight, Info, Hourglass } from "lucide-react";
import { site } from "@/content/site";

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "quiet" | "onDark";

const variants: Record<Variant, string> = {
  primary: "bg-drip-600 text-white hover:bg-drip-700 active:bg-drip-800 shadow-[inset_0_-2px_0_rgba(0,0,0,0.18)]",
  secondary: "bg-white text-basalt-900 border border-basalt-800/25 hover:border-basalt-800 hover:bg-gel-50",
  quiet: "text-drip-700 hover:text-drip-800 hover:bg-drip-50 px-2!",
  onDark: "bg-gel-100 text-basalt-900 hover:bg-white",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 min-h-12 font-semibold text-[0.98rem] [font-stretch:92%] transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

export function ButtonLink({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cx(base, variants[variant], className)} {...props} />;
}

export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cx(base, variants[variant], className)} {...props} />;
}

export function Section({ id, className, children, tone = "plain" }: { id?: string; className?: string; children: ReactNode; tone?: "plain" | "white" | "dark" }) {
  const tones = { plain: "", white: "bg-white border-y border-gel-200", dark: "bg-basalt-800 text-gel-100" };
  return (
    <section id={id} className={cx("py-14 sm:py-20", tones[tone], className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({ title, lead, action, id }: { title: string; lead?: string; action?: ReactNode; id?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="text-[1.85rem] sm:text-[2.35rem]">{title}</h2>
        {lead && <p className="mt-3 text-lg text-basalt-600">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "vine" | "drip" | "granule" }) {
  const tones = {
    neutral: "bg-gel-200 text-basalt-700",
    vine: "bg-vine-50 text-vine-700",
    drip: "bg-drip-50 text-drip-800",
    granule: "bg-granule-50 text-granule-700",
  };
  return <span className={cx("inline-flex items-center rounded-sm px-2 py-0.5 text-[0.8rem] font-semibold", tones[tone])}>{children}</span>;
}

/** Ochre note for values that are indicative rather than batch-verified. */
export function IndicativeNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-2.5 rounded-md border border-granule-100 bg-granule-50 px-4 py-3 text-[0.94rem] text-granule-700">
      <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

/** Honest state for content Sarovar has not supplied yet. */
export function Pending({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-lg border-2 border-dashed border-gel-300 bg-gel-50 p-6 sm:p-8">
      <div className="flex items-start gap-3">
        <Hourglass aria-hidden className="mt-1 size-5 shrink-0 text-basalt-500" />
        <div>
          <h3 className="text-lg">{title}</h3>
          <div className="mt-1.5 max-w-prose text-basalt-600">{children}</div>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </div>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: new URL(c.href, site.url).toString() } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-[0.92rem] text-basalt-500">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-basalt-900 hover:underline">Home</Link>
        </li>
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight aria-hidden className="size-3.5" />
            {c.href ? (
              <Link href={c.href} className="hover:text-basalt-900 hover:underline">{c.label}</Link>
            ) : (
              <span aria-current="page" className="text-basalt-700">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ crumbs, title, lead, children, aside }: { crumbs: Crumb[]; title: string; lead?: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="border-b border-gel-200 bg-gel-50">
      <div className="wrap pb-10 pt-6 sm:pb-14 sm:pt-8">
        <Breadcrumbs items={crumbs} />
        <div className={cx("mt-6 grid gap-8", !!aside && "lg:grid-cols-[1fr_22rem] lg:items-end")}>
          <div className="max-w-3xl">
            <h1 className="text-[2.25rem] sm:text-[3rem] lg:text-[3.4rem]">{title}</h1>
            {lead && <p className="mt-4 max-w-2xl text-lg text-basalt-600 sm:text-xl">{lead}</p>}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside}
        </div>
      </div>
    </header>
  );
}

/** A list row that links somewhere — used instead of identical card grids. */
export function LinkRow({ href, title, meta, children }: { href: string; title: string; meta?: ReactNode; children?: ReactNode }) {
  return (
    <Link href={href} className="group flex items-start justify-between gap-6 border-t border-gel-300 py-5 last:border-b hover:bg-white/70 sm:px-3">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-semibold text-basalt-900 [font-stretch:92%] group-hover:text-drip-700">{title}</span>
          {meta}
        </div>
        {children && <div className="mt-1 text-basalt-600">{children}</div>}
      </div>
      <ChevronRight aria-hidden className="mt-1 size-5 shrink-0 text-basalt-400 transition-transform group-hover:translate-x-0.5 group-hover:text-drip-600" />
    </Link>
  );
}
