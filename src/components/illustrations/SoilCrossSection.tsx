/**
 * Soil profile under a drip-irrigated vine: dry granules away from the dripper,
 * swollen gel inside the wetting zone next to the roots. Pure SVG, no images.
 */

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const W = 1200;
const H = 360;
const SURFACE = 92;

const drippers = [380, 820];

function inWetZone(x: number, y: number) {
  return drippers.some((dx) => ((x - dx) / 190) ** 2 + ((y - 205) / 105) ** 2 < 1);
}

const r = rng(7);
const specks = Array.from({ length: 160 }, () => ({ x: r() * W, y: SURFACE + 8 + r() * (H - SURFACE - 10), s: 0.8 + r() * 1.8 }));
const granules = Array.from({ length: 90 }, () => {
  const x = 40 + r() * (W - 80);
  const y = 150 + r() * 150;
  return { x, y, wet: inWetZone(x, y), rot: r() * 60, size: 0.8 + r() * 0.5 };
}).filter((g, i, arr) => arr.findIndex((o) => Math.hypot(o.x - g.x, o.y - g.y) < 34) === i);

function Hex({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(Math.cos(a) * 5 * s).toFixed(2)},${(Math.sin(a) * 5 * s).toFixed(2)}`;
  }).join(" ");
  return <polygon points={pts} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`} fill="#e9ece6" stroke="#c9d3cd" strokeWidth="0.8" />;
}

function Root({ d, w }: { d: string; w: number }) {
  return <path d={d} fill="none" stroke="#a88f74" strokeWidth={w} strokeLinecap="round" />;
}

export function SoilCrossSection() {
  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby="soil-title soil-desc">
        <title id="soil-title">Hydrogel in the root zone of a drip-irrigated vine</title>
        <desc id="soil-desc">
          A cross-section of soil under a drip line. Inside the wetting zone below each dripper, hydrogel granules have swollen into gel next to the roots. Further away, dry granules wait to absorb water at the next irrigation.
        </desc>
        <defs>
          <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a3e35" />
            <stop offset="0.35" stopColor="#3b322c" />
            <stop offset="1" stopColor="#231c18" />
          </linearGradient>
          <radialGradient id="wet" cx="0.5" cy="0.42" r="0.6">
            <stop offset="0" stopColor="#1b8aa6" stopOpacity="0.55" />
            <stop offset="0.7" stopColor="#1b8aa6" stopOpacity="0.18" />
            <stop offset="1" stopColor="#1b8aa6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gel" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#e8f4f7" />
            <stop offset="0.45" stopColor="#7fbfd1" />
            <stop offset="1" stopColor="#1b8aa6" />
          </radialGradient>
        </defs>

        {/* ground */}
        <rect x="0" y={SURFACE} width={W} height={H - SURFACE} fill="url(#soil)" />
        <path d={`M0 ${SURFACE} Q 300 ${SURFACE - 6} 600 ${SURFACE} T 1200 ${SURFACE} V ${SURFACE + 6} H 0 Z`} fill="#5a4b40" />
        {specks.map((s, i) => (
          <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.s.toFixed(2)} fill="#6b5a4c" opacity="0.55" />
        ))}

        {/* wetting zones */}
        {drippers.map((dx) => (
          <ellipse key={dx} cx={dx} cy={200} rx={200} ry={118} fill="url(#wet)" />
        ))}

        {/* vine trunk + canopy hint */}
        <path d="M600 92 C 596 70 604 52 598 30" stroke="#5a4b40" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M598 34 C 560 26 520 30 470 22 M600 32 C 650 24 700 30 740 20" stroke="#5a4b40" strokeWidth="5" strokeLinecap="round" fill="none" />
        {[470, 515, 560, 650, 695, 740].map((x, i) => (
          <path key={x} d={`M${x} ${22 + (i % 2) * 6} c -12 -14 4 -26 14 -14 c 10 -12 26 2 12 14 c 6 10 -10 18 -13 6 c -4 12 -20 4 -13 -6 z`} fill="#4e7a2a" />
        ))}

        {/* roots */}
        <g>
          <Root d="M600 92 C 598 140 602 190 596 250" w={7} />
          <Root d="M599 120 C 560 140 500 150 430 190 C 400 205 380 230 360 260" w={4} />
          <Root d="M601 125 C 650 145 720 160 790 195 C 820 210 840 235 860 262" w={4} />
          <Root d="M598 170 C 560 190 520 215 480 250" w={2.5} />
          <Root d="M601 175 C 640 195 690 220 730 255" w={2.5} />
          <Root d="M470 182 C 450 172 430 168 405 172" w={1.6} />
          <Root d="M745 175 C 770 168 790 166 812 170" w={1.6} />
          <Root d="M597 230 C 585 260 570 280 560 300" w={2} />
          <Root d="M598 240 C 612 266 630 286 640 304" w={2} />
        </g>

        {/* granules */}
        {granules.map((g, i) =>
          g.wet ? (
            <g key={i} transform={`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)})`}>
              <ellipse className="gel-swell" style={{ animationDelay: `${(0.25 + (i % 9) * 0.08).toFixed(2)}s` }} rx={13 * g.size} ry={11 * g.size} fill="url(#gel)" stroke="#e8f4f7" strokeOpacity="0.6" strokeWidth="1" />
            </g>
          ) : (
            <Hex key={i} x={g.x} y={g.y} s={g.size} rot={g.rot} />
          ),
        )}

        {/* drip line */}
        <line x1="0" y1={SURFACE - 9} x2={W} y2={SURFACE - 9} stroke="#1c1714" strokeWidth="7" strokeLinecap="round" />
        {drippers.map((dx) => (
          <g key={dx}>
            <rect x={dx - 9} y={SURFACE - 15} width="18" height="12" rx="3" fill="#3b322c" />
            <path d={`M${dx} ${SURFACE - 2} q -4 7 0 10 q 4 -3 0 -10`} fill="#1b8aa6" />
          </g>
        ))}

        {/* labels (wide screens) */}
        <g className="hidden md:inline" fontFamily="Archivo Variable, sans-serif" fontSize="15" fontWeight="600">
          <g>
            <line x1="1000" y1={SURFACE - 9} x2="1040" y2="40" stroke="#6b615a" strokeWidth="1" />
            <text x="1046" y="44" fill="#2a221d">Drip line</text>
          </g>
          <g>
            <line x1="380" y1="150" x2="190" y2="128" stroke="#e8f4f7" strokeWidth="1" />
            <text x="40" y="124" fill="#e8f4f7">Wetting zone</text>
          </g>
          <g>
            <line x1="905" y1="210" x2="1000" y2="168" stroke="#e8f4f7" strokeWidth="1" />
            <text x="1006" y="164" fill="#e8f4f7">Swollen gel</text>
            <text x="1006" y="183" fill="#c9d3cd" fontWeight="400" fontSize="13">holds water by the roots</text>
          </g>
          <g>
            <text x="40" y="330" fill="#e2e8e4">Dry granules</text>
            <text x="40" y="348" fill="#c9d3cd" fontWeight="400" fontSize="13">re-absorb at the next irrigation</text>
          </g>
          <g>
            <line x1="1150" y1="150" x2="1150" y2="300" stroke="#c9d3cd" strokeWidth="1" />
            <line x1="1144" y1="150" x2="1156" y2="150" stroke="#c9d3cd" strokeWidth="1" />
            <line x1="1144" y1="300" x2="1156" y2="300" stroke="#c9d3cd" strokeWidth="1" />
            <text x="1140" y="292" fill="#c9d3cd" fontSize="13" fontWeight="500" textAnchor="end">root zone</text>
          </g>
        </g>
      </svg>
      <figcaption className="wrap mt-4 grid gap-2 text-[0.93rem] text-basalt-600 sm:grid-cols-3 md:hidden">
        <span className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-full bg-drip-500" />Swollen gel in the wetting zone</span>
        <span className="flex items-center gap-2"><span aria-hidden className="size-3 rotate-45 border border-gel-300 bg-gel-100" />Dry granules wait for water</span>
        <span className="flex items-center gap-2"><span aria-hidden className="h-1 w-4 rounded bg-basalt-900" />Drip line above the roots</span>
      </figcaption>
    </figure>
  );
}
