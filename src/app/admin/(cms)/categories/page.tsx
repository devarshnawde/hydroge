import { CategoryManager } from "@/components/blog/CategoryManager";
import { adminListCategories } from "@/lib/blog/queries";

export const metadata = { title: "Categories" };

export default async function Page() {
  const categories = await adminListCategories();
  return (
    <>
      <h1 className="text-3xl sm:text-4xl">Categories</h1>
      <p className="mt-1 text-basalt-600">Group articles so readers can filter the blog. Deleting a category keeps its articles, uncategorised.</p>
      <CategoryManager categories={categories} />
    </>
  );
}
