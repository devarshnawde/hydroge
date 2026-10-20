/* eslint-disable @next/next/no-img-element */
/** Sarovar logo (client-supplied) with the Hydrogel product label. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5" translate="no">
      <span className={inverted ? "rounded-md bg-white px-2 py-1.5" : ""}>
        <img src="/sarovar-logo.png" alt="Sarovar" width={600} height={189} className="h-8 w-auto sm:h-9" />
      </span>
      <span className={`border-l pl-2.5 text-[0.95rem] font-bold leading-tight [font-stretch:88%] ${inverted ? "border-white/25 text-gel-100" : "border-gel-300 text-basalt-800"}`}>
        Hydrogel
      </span>
    </span>
  );
}
