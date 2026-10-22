import type { Metadata } from "next";
import { LoginForm } from "@/components/blog/LoginForm";

export const metadata: Metadata = { title: "Editor sign-in", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <div className="wrap flex justify-center py-16 sm:py-24" translate="no">
      <div className="w-full max-w-md">
        <h1 className="text-3xl">Editor sign-in</h1>
        <p className="mt-2 text-basalt-600">For Sarovar staff who write and publish blog articles.</p>
        <LoginForm />
      </div>
    </div>
  );
}
