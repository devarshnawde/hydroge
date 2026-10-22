import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/layout/CtaBand";
import { formatDate } from "@/components/blog/PostCard";
import { getPublishedPost } from "@/lib/blog/queries";
import { sanitizePostHtml } from "@/lib/blog/sanitize";
import { blogImagePrefix } from "@/lib/supabase/config";
import { site } from "@/content/site";

/** ISR: pages are cached and refreshed on publish/update via revalidatePath, with a 5-minute safety net. */
export const revalidate = 300;
export function generateStaticParams() {
  return [];
}

/** null = not found; "unavailable" = Supabase did not answer (rendered as a friendly state, not a 500). */
async function load(slug: string) {
  if (!/^[a-z0-9-]{1,100}$/.test(slug)) return null;
  const res = await getPublishedPost(slug);
  return res.ok ? res.data : ("unavailable" as const);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await load((await params).slug);
  if (p === "unavailable") return { title: "Article unavailable", robots: { index: false } };
  if (!p) return { title: "Article not found", robots: { index: false } };
  const title = p.seo_title || p.title;
  const description = p.seo_description || p.excerpt || undefined;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${p.slug}/`,
      siteName: site.brand,
      publishedTime: p.published_at ?? undefined,
      modifiedTime: p.updated_at,
      images: p.cover_image_url ? [{ url: p.cover_image_url, alt: p.cover_image_alt ?? "" }] : undefined,
    },
    twitter: { card: p.cover_image_url ? "summary_large_image" : "summary", title, description },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await load((await params).slug);
  if (!p) notFound();
  if (p === "unavailable")
    return (
      <div className="wrap py-20">
        <h1 className="text-3xl">This article can&apos;t be loaded right now</h1>
        <p className="mt-3 max-w-xl text-basalt-600">The blog service did not respond. The rest of the site works as usual — try again in a few minutes.</p>
        <Link className="link mt-6 inline-block font-semibold" href="/blog/">All articles</Link>
      </div>
    );
  const html = sanitizePostHtml(p.content_html, blogImagePrefix());
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.seo_description || p.excerpt || undefined,
    image: p.cover_image_url || undefined,
    datePublished: p.published_at,
    dateModified: p.updated_at,
    mainEntityOfPage: new URL(`/blog/${p.slug}/`, site.url).toString(),
    publisher: { "@type": "Organization", name: site.legalName },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero crumbs={[{ label: "Blog", href: "/blog/" }, { label: p.title }]} title={p.title} lead={p.excerpt ?? undefined} />
      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-basalt-500">
            {p.category && (
              <>
                <Link href={`/blog/?category=${p.category.slug}`} className="font-semibold text-vine-700 hover:underline">{p.category.name}</Link>
                {" — "}
              </>
            )}
            Published <time dateTime={p.published_at ?? undefined}>{formatDate(p.published_at)}</time>
            {p.updated_at && p.published_at && new Date(p.updated_at).getTime() - new Date(p.published_at).getTime() > 86_400_000 && <>, updated {formatDate(p.updated_at)}</>}
          </p>
          {p.cover_image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover_image_url} alt={p.cover_image_alt ?? ""} className="mt-6 aspect-[16/9] w-full rounded-lg object-cover" />
          )}
          <div className="prose-sh mt-8" dangerouslySetInnerHTML={{ __html: html }} />
          <p className="mt-12 border-t border-gel-300 pt-6">
            <Link href="/blog/" className="link font-semibold">All articles</Link>
          </p>
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
