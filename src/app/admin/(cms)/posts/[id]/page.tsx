import Link from "next/link";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/blog/PostEditor";
import { adminGetPost, adminListCategories } from "@/lib/blog/queries";
import { isUuid } from "@/lib/blog/validation";
import { site } from "@/content/site";

export const metadata = { title: "Edit article" };

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }) {
  const { id } = await params;
  const { created } = await searchParams;
  if (!isUuid(id)) notFound();
  const [post, categories] = await Promise.all([adminGetPost(id), adminListCategories()]);
  if (!post) notFound();
  return (
    <>
      <Link href="/admin/" className="text-sm font-semibold text-drip-700 hover:underline">All articles</Link>
      <h1 className="mb-6 mt-2 text-3xl sm:text-4xl">Edit article</h1>
      <PostEditor key={post.id} post={post} categories={categories} siteUrl={site.url} flash={created === "published" ? "Article published." : created ? "Draft saved." : undefined} />
    </>
  );
}
