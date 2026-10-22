import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/blog/queries";
import { signOutAction } from "@/lib/blog/actions";

export const metadata: Metadata = { title: { default: "Blog admin", template: "%s | Blog admin" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await getAdminContext();
  if (!user) redirect("/admin/login/");

  const signOut = (
    <form action={signOutAction}>
      <button type="submit" className="text-sm font-semibold text-basalt-700 hover:text-drip-700 hover:underline">Sign out</button>
    </form>
  );

  if (!isAdmin) {
    return (
      <div className="wrap py-20" translate="no">
        <h1 className="text-3xl">No editor access</h1>
        <p className="mt-3 max-w-xl text-basalt-600">You are signed in as {user.email}, but this account has not been given access to the blog. Ask the site administrator to add it.</p>
        <div className="mt-6">{signOut}</div>
      </div>
    );
  }

  return (
    <div className="notranslate" translate="no">
      <div className="border-b border-gel-200 bg-basalt-800 text-gel-100">
        <div className="wrap flex min-h-12 flex-wrap items-center gap-x-6 gap-y-2 py-2">
          <span className="font-bold text-white [font-stretch:88%]">Blog admin</span>
          <nav aria-label="Blog admin" className="flex gap-5 text-sm font-semibold">
            <Link href="/admin/" className="hover:text-white hover:underline">Articles</Link>
            <Link href="/admin/posts/new/" className="hover:text-white hover:underline">New article</Link>
            <Link href="/admin/categories/" className="hover:text-white hover:underline">Categories</Link>
            <Link href="/blog/" className="hover:text-white hover:underline">View blog</Link>
          </nav>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <span className="hidden text-gel-300 sm:inline">{user.email}</span>
            <form action={signOutAction}>
              <button type="submit" className="font-semibold text-white hover:underline">Sign out</button>
            </form>
          </div>
        </div>
      </div>
      <div className="wrap py-8 sm:py-10">{children}</div>
    </div>
  );
}
