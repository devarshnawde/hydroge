"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useId, useMemo, useState } from "react";
import { Calculator, Sprout } from "lucide-react";
import { areaUnits, dosageProfiles, DOSAGE_DISCLAIMER, soilFactors } from "@/content/dosage";
import { calculateDosage, formatKg, getProfile, type AreaUnit, type CalcOutcome, type SoilId } from "@/lib/calculator";
import { Button, ButtonLink, cx, IndicativeNote } from "@/components/ui";

export function DosageCalculator() {
  return (
    <Suspense fallback={<div className="h-[30rem] animate-pulse rounded-lg bg-white" aria-hidden />}>
      <Inner />
    </Suspense>
  );
}

const groups = Array.from(new Set(dosageProfiles.map((p) => p.group)));

function Inner() {
  const params = useSearchParams();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const initialUse = getProfile(params.get("use") ?? "")?.id ?? "grapes";
  const [useId_, setUse] = useState(initialUse);
  const [soil, setSoil] = useState<SoilId>("medium");
  const [area, setArea] = useState("");
  const [unit, setUnit] = useState<AreaUnit>("acre");
  const [plants, setPlants] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const profile = getProfile(useId_)!;
  const outcome: CalcOutcome | null = useMemo(() => {
    if (!submitted) return null;
    return calculateDosage({
      useId: useId_,
      soil,
      area: area.trim() === "" ? undefined : Number(area),
      unit,
      plants: plants.trim() === "" ? undefined : Number(plants),
    });
  }, [submitted, useId_, soil, area, unit, plants]);

  const errors = outcome && !outcome.ok ? outcome.errors : {};
  const result = outcome && outcome.ok ? outcome.result : null;

  const quoteHref = result
    ? `/contact/?${new URLSearchParams({
        type: "quote",
        requestKind: "quotation",
        product: "potassium-polyacrylate",
        quantity: `${formatKg(result.minKg)} – ${formatKg(result.maxKg)}`,
        crop: result.profile.label,
        message: `Calculator estimate: ${formatKg(result.minKg)} – ${formatKg(result.maxKg)} of agricultural hydrogel for ${result.profile.label}, ${result.quantityLabel}, ${soilFactors.find((s) => s.id === soil)?.label.split(" — ")[0].toLowerCase()} soil. Please confirm the rate and quote.`,
      }).toString()}`
    : "#";

  return (
    <div className="grid overflow-hidden rounded-lg border border-gel-300 bg-white lg:grid-cols-[1fr_24rem]">
      <form
        noValidate
        className="p-5 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="flex items-center gap-2.5">
          <Calculator aria-hidden className="size-5 text-drip-600" />
          <h2 className="text-2xl">Dosage calculator</h2>
        </div>
        <p className="mt-2 text-basalt-600">Estimate how much agricultural hydrogel to buy for your crop and area.</p>

        <div className="mt-6 grid gap-6">
          <div>
            <label htmlFor={`${uid}-use`} className="field-label">Crop or use</label>
            <select id={`${uid}-use`} className="field" value={useId_} onChange={(e) => setUse(e.target.value)}>
              {groups.map((g) => (
                <optgroup key={g} label={g}>
                  {dosageProfiles
                    .filter((p) => p.group === g)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
            <p className="field-hint">
              Rate used: {profile.min}–{profile.max} {profile.basis === "area" ? "kg per acre" : "g per plant"}
            </p>
          </div>

          {profile.basis === "area" ? (
            <div className="grid grid-cols-[1fr_9rem] gap-3">
              <div>
                <label htmlFor={`${uid}-area`} className="field-label">Area to treat</label>
                <input
                  id={`${uid}-area`}
                  className="field num"
                  inputMode="decimal"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="e.g. 2"
                  value={area}
                  aria-invalid={!!errors.area}
                  aria-describedby={errors.area ? `${uid}-area-err` : undefined}
                  onChange={(e) => setArea(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-unit`} className="field-label">Unit</label>
                <select id={`${uid}-unit`} className="field" value={unit} onChange={(e) => setUnit(e.target.value as AreaUnit)}>
                  {areaUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              {errors.area && <p id={`${uid}-area-err`} className="field-error col-span-2 -mt-1">{errors.area}</p>}
            </div>
          ) : (
            <div>
              <label htmlFor={`${uid}-plants`} className="field-label">
                Number of {profile.id === "plantation-pit" ? "pits" : profile.id === "nursery" ? "bags or seedlings" : "plants"}
              </label>
              <input
                id={`${uid}-plants`}
                className="field num"
                inputMode="numeric"
                type="number"
                min="1"
                step="1"
                placeholder="e.g. 600"
                value={plants}
                aria-invalid={!!errors.plants}
                aria-describedby={errors.plants ? `${uid}-plants-err` : `${uid}-plants-hint`}
                onChange={(e) => setPlants(e.target.value)}
              />
              {errors.plants ? (
                <p id={`${uid}-plants-err`} className="field-error">{errors.plants}</p>
              ) : (
                <p id={`${uid}-plants-hint`} className="field-hint">Count only the plants you will treat.</p>
              )}
            </div>
          )}

          <fieldset>
            <legend className="field-label">Soil type</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {soilFactors.map((s) => (
                <label key={s.id} className={cx("flex cursor-pointer gap-2.5 rounded-md border p-3", soil === s.id ? "border-drip-600 bg-drip-50" : "border-gel-300 hover:border-basalt-400")}>
                  <input type="radio" name={`${uid}-soil`} className="mt-1 accent-drip-600" checked={soil === s.id} onChange={() => setSoil(s.id)} />
                  <span>
                    <span className="block font-semibold leading-snug">{s.label.split(" — ")[0]}</span>
                    <span className="block text-sm text-basalt-600">{s.label.split(" — ")[1]}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <Button type="submit" className="mt-7">
          {submitted ? "Recalculate" : "Calculate quantity"}
        </Button>
      </form>

      <div className="border-t border-gel-200 bg-basalt-800 p-5 text-gel-100 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
        {!result ? (
          <div className="flex h-full flex-col justify-center">
            <Sprout aria-hidden className="size-8 text-vine-100" />
            <p className="mt-3 text-xl font-semibold text-white [font-stretch:90%]">Your estimate appears here</p>
            <p className="mt-2 text-gel-300">
              {submitted ? "Fix the highlighted field to see the estimate." : "Choose your crop, enter the area or plant count, pick your soil and press Calculate quantity."}
            </p>
          </div>
        ) : (
          <div>
            <p className="text-gel-300">Estimated quantity</p>
            <p className="mt-1 text-[2.6rem] font-bold leading-none text-white [font-stretch:85%] num">
              {formatKg(result.minKg).replace(" kg", "")}–{formatKg(result.maxKg)}
            </p>
            <p className="mt-2 text-gel-300">
              {result.profile.label}, {result.quantityLabel}
            </p>
            <dl className="mt-5 space-y-3 border-t border-white/15 pt-5 text-[0.95rem]">
              <div>
                <dt className="text-gel-300">How we calculated it</dt>
                <dd className="mt-0.5 text-white num">{result.formula}</dd>
              </div>
              <div>
                <dt className="text-gel-300">Where to place it</dt>
                <dd className="mt-0.5 text-white">{result.profile.placement}</dd>
              </div>
            </dl>
            <div className="mt-6 grid gap-2">
              <ButtonLink href={quoteHref} variant="onDark">
                Request a quote for this quantity
              </ButtonLink>
              <Link href={`/contact/?type=field-trial`} className="py-2 text-center font-semibold text-drip-100 underline-offset-4 hover:underline">
                Ask for a field trial instead
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-gel-200 p-5 sm:px-8 lg:col-span-2">
        <IndicativeNote>{DOSAGE_DISCLAIMER}</IndicativeNote>
      </div>
    </div>
  );
}
