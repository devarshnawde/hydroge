import { PostEditor } from "@/components/blog/PostEditor";
import { adminListCategories } from "@/lib/blog/queries";
import { site } from "@/content/site";

export const metadata = { title: "New article" };

export default async function Page() {
  const categories = await adminListCategories();
  return (
    <>
      <h1 className="mb-6 text-3xl sm:text-4xl">New article</h1>
      <PostEditor categories={categories} siteUrl={site.url} />
    </>
  );
}
