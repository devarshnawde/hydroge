import Link from "next/link";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="wrap py-20 sm:py-28">
      <p className="num text-7xl font-extrabold text-gel-300 [font-stretch:75%]">404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">This page isn&apos;t here</h1>
      <p className="mt-4 max-w-xl text-lg text-basalt-600">The link may be out of date. Press the search button at the top, or start from one of these.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/products/" variant="secondary">Browse products</ButtonLink>
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <li><Link className="link" href="/knowledge-centre/selection-guide/">Dosage calculator</Link></li>
        <li><Link className="link" href="/applications/agriculture/">Crop guides</Link></li>
        <li><Link className="link" href="/contact/">Contact</Link></li>
      </ul>
    </div>
  );
}
