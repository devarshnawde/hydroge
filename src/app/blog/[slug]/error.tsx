"use client";

import Link from "next/link";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="wrap py-20">
      <h1 className="text-3xl">This article can&apos;t be loaded right now</h1>
      <p className="mt-3 max-w-xl text-basalt-600">The blog service did not respond. The rest of the site works as usual.</p>
      <div className="mt-6 flex gap-5 font-semibold">
        <button type="button" className="link" onClick={reset}>Try again</button>
        <Link className="link" href="/blog/">All articles</Link>
      </div>
    </div>
  );
}
