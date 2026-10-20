const steps = [
  { title: "Absorb", body: "Irrigation or rain reaches the granule. It swells into gel within minutes to hours.", r: 9 },
  { title: "Hold", body: "Water that would drain below the roots or evaporate stays in the gel.", r: 20 },
  { title: "Release", body: "As the soil dries, roots draw water back out of the gel.", r: 14 },
  { title: "Repeat", body: "The granule shrinks, then re-absorbs at the next watering — for many cycles.", r: 7 },
];

/** Absorb → hold → release → repeat, drawn as a granule changing size. */
export function HydrogelCycle() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg border border-gel-300 bg-gel-300 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col bg-white p-6">
          <svg viewBox="0 0 64 48" className="h-12 w-16" aria-hidden>
            <line x1="0" y1="40" x2="64" y2="40" stroke="#c9d3cd" strokeWidth="2" />
            <circle cx="32" cy={40 - s.r} r={s.r} fill={i === 3 ? "#e9ece6" : "#7fbfd1"} stroke={i === 3 ? "#8a8079" : "#0c6e8a"} strokeWidth="2" />
            {i === 0 && <path d="M32 2 q -5 8 0 11 q 5 -3 0 -11" fill="#1b8aa6" />}
            {i === 2 && <path d="M48 30 q 8 -4 12 0" stroke="#4e7a2a" strokeWidth="2.5" fill="none" strokeLinecap="round" />}
          </svg>
          <p className="mt-4 text-sm font-semibold text-basalt-500 num">Step {i + 1} of 4</p>
          <h3 className="mt-1 text-xl">{s.title}</h3>
          <p className="mt-2 text-basalt-600">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
