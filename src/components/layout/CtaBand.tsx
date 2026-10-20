import Link from "next/link";
import { ButtonLink } from "@/components/ui";

export function CtaBand({
  title = "Not sure which grade or how much?",
  body = "Tell us your crop or product, soil or liquid, and water source. Sarovar's technical team will recommend a grade and a starting dose.",
  primary = { label: "Ask for technical advice", href: "/contact/?type=technical" },
  secondary = { label: "Request a sample", href: "/products/request-sample/" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="border-t border-gel-200 bg-drip-800 text-white">
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-[1.7rem] text-white sm:text-[2rem]">{title}</h2>
          <p className="mt-2 text-drip-100">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-4">
          <ButtonLink href={primary.href} variant="onDark">{primary.label}</ButtonLink>
          <Link href={secondary.href} className="font-semibold text-white underline-offset-4 hover:underline">{secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}
