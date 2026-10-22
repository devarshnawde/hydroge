import Link from "next/link";
import type { BlogPostWithCategory } from "@/lib/blog/types";

export const formatDate = (d: string | null) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "");

export function PostCard({ p }: { p: BlogPostWithCategory }) {
  return (
    <li className="flex flex-col">
      <Link href={`/blog/${p.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-gel-300 bg-white hover:border-drip-600">
        {p.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover_image_url} alt={p.cover_image_alt ?? ""} loading="lazy" className="aspect-[16/9] w-full object-cover" />
        ) : (
          <div aria-hidden className="aspect-[16/9] w-full bg-[radial-gradient(circle_at_30%_40%,var(--color-drip-100),transparent_60%),radial-gradient(circle_at_75%_70%,var(--color-vine-100),transparent_55%)] bg-gel-50" />
        )}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-sm text-basalt-500">
            {p.category?.name && <span className="font-semibold text-vine-700">{p.category.name}</span>}
            {p.category?.name && " — "}
            <time dateTime={p.published_at ?? undefined}>{formatDate(p.published_at)}</time>
          </p>
          <h2 className="mt-2 text-xl group-hover:text-drip-700">{p.title}</h2>
          {p.excerpt && <p className="mt-2 line-clamp-3 text-basalt-600">{p.excerpt}</p>}
        </div>
      </Link>
    </li>
  );
}
