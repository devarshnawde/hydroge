"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, ClipboardCopy, Eye, Loader2, Mail, MessageCircle } from "lucide-react";
import { enquiryConfigs, getEnquiryConfig, indianStates, OUTSIDE_INDIA, type EnquiryConfig, type FieldDef } from "@/content/enquiry";
import type { EnquiryType } from "@/content/types";
import { validateEnquiry, type ContactValues } from "@/lib/validation";
import { buildPayload, submitEnquiry, summarise, type SubmitResult } from "@/lib/enquiry";
import { Button, cx } from "@/components/ui";
import { site } from "@/content/site";

interface Props {
  defaultType?: EnquiryType;
  /** restrict the type picker; a single entry hides the picker */
  types?: EnquiryType[];
  /** values applied before URL parameters */
  presets?: Record<string, string>;
  heading?: string;
}

export function EnquiryForm(props: Props) {
  return (
    <Suspense fallback={<div className="h-[36rem] animate-pulse rounded-lg bg-white" aria-hidden />}>
      <EnquiryFormInner {...props} />
    </Suspense>
  );
}

const empty: ContactValues = { name: "", phone: "", email: "", organisation: "", state: "", district: "", message: "", consent: false, fields: {} };

const fieldDefaults: Partial<Record<EnquiryType, Record<string, string>>> = { quote: { requestKind: "quotation" }, technical: { documents: "none" } };

function prefillFields(config: EnquiryConfig, sources: Record<string, string | null | undefined>) {
  const out: Record<string, string> = { ...(fieldDefaults[config.type] ?? {}) };
  for (const f of config.fields) {
    const v = sources[f.name];
    if (!v) continue;
    if (f.kind === "select" && !f.options?.some((o) => o.value === v)) continue;
    out[f.name] = v;
  }
  return out;
}

function EnquiryFormInner({ defaultType = "general", types, presets = {}, heading }: Props) {
  const params = useSearchParams();
  const pathname = usePathname();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const allowed = useMemo(() => (types ? enquiryConfigs.filter((c) => types.includes(c.type)) : enquiryConfigs), [types]);

  const initial = useMemo(() => {
    const src: Record<string, string | null> = { ...presets };
    params.forEach((v, k) => (src[k] = v));
    const fallback = allowed.some((c) => c.type === defaultType) ? defaultType : allowed[0].type;
    const requested = src.type && allowed.some((c) => c.type === src.type) ? (src.type as EnquiryType) : fallback;
    const config = getEnquiryConfig(requested);
    const state = src.state && (indianStates.includes(src.state) || src.state === OUTSIDE_INDIA) ? src.state : "";
    return {
      type: config.type,
      values: { ...empty, state, district: src.district ?? "", message: src.message ?? "", fields: prefillFields(config, src) } as ContactValues,
      src,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const [type, setType] = useState<EnquiryType>(initial.type);
  const [values, setValues] = useState<ContactValues>(initial.values);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // URL changes (e.g. a CTA on the same page) re-apply the prefill
  useEffect(() => {
    setType(initial.type);
    setValues(initial.values);
    setErrors({});
    setAttempted(false);
    setResult(null);
  }, [initial]);

  const config = getEnquiryConfig(type);
  const rules = {
    emailRequired: config.emailRequired,
    organisationRequired: config.organisationRequired,
    requiredFields: config.fields.filter((f) => f.required).map((f) => ({ name: f.name, label: f.label })),
  };

  const update = (patch: Partial<ContactValues>) => {
    const next = { ...values, ...patch };
    setValues(next);
    if (attempted) setErrors(validateEnquiry(next, rules));
  };
  const setField = (name: string, v: string) => update({ fields: { ...values.fields, [name]: v } });

  const switchType = (t: EnquiryType) => {
    setType(t);
    const nextConfig = getEnquiryConfig(t);
    // keep type-specific values that still apply (e.g. product)
    const kept = prefillFields(nextConfig, { ...initial.src, ...values.fields });
    setValues((v) => ({ ...v, fields: kept }));
    setErrors({});
    setAttempted(false);
  };

  const fieldId = (name: string) => `${uid}-${name.replace(/\./g, "-")}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const errs = validateEnquiry(values, rules);
    setErrors(errs);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => {
        summaryRef.current?.focus();
      });
      return;
    }
    setBusy(true);
    const payload = buildPayload(type, values, pathname ?? "");
    const labels = Object.fromEntries(config.fields.map((f) => [f.name, f.label]));
    const optionLabels = Object.fromEntries(
      Object.entries(payload.fields).map(([k, v]) => [k, config.fields.find((f) => f.name === k)?.options?.find((o) => o.value === v)?.label ?? v]),
    );
    const summary = summarise({ ...payload, fields: optionLabels }, config.label, labels);
    const res = await submitEnquiry(payload, summary);
    setBusy(false);
    setResult(res);
    if (res.status !== "error") requestAnimationFrame(() => resultRef.current?.focus());
  };

  if (result && result.status !== "error") {
    return (
      <div ref={resultRef} tabIndex={-1} className="rounded-lg border border-gel-300 bg-white p-6 outline-none sm:p-8" aria-live="polite">
        {result.status === "sent" ? (
          <>
            <CheckCircle2 aria-hidden className="size-9 text-vine-600" />
            <h2 className="mt-3 text-2xl">Enquiry sent</h2>
            <p className="mt-2 text-basalt-600">
              Your reference is <strong className="num text-basalt-900">{result.reference}</strong>. Sarovar&apos;s team will contact you on{" "}
              <strong className="text-basalt-900">{values.phone}</strong>
              {values.email && <> or at {values.email}</>}.
            </p>
          </>
        ) : (
          <PreviewResult reference={result.reference} summary={result.summary} />
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {result.status === "preview" && (
            <Button variant="secondary" type="button" onClick={() => setResult(null)}>
              Edit enquiry
            </Button>
          )}
          <Button
            variant={result.status === "preview" ? "quiet" : "secondary"}
            type="button"
            onClick={() => {
              setValues(empty);
              setResult(null);
              setAttempted(false);
            }}
          >
            Start a new enquiry
          </Button>
        </div>
      </div>
    );
  }

  const errorList = Object.entries(errors);

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-lg border border-gel-300 bg-white p-5 sm:p-8" aria-describedby={`${uid}-req`}>
      {heading && <h2 className="mb-1 text-2xl">{heading}</h2>}

      {allowed.length > 1 && (
        <fieldset className="mb-7">
          <legend className="field-label">What do you need?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {allowed.map((c) => (
              <label
                key={c.type}
                className={cx(
                  "flex cursor-pointer gap-3 rounded-md border p-3 transition-colors",
                  type === c.type ? "border-drip-600 bg-drip-50" : "border-gel-300 hover:border-basalt-400",
                )}
              >
                <input type="radio" name={`${uid}-type`} className="mt-1 accent-drip-600" checked={type === c.type} onChange={() => switchType(c.type)} />
                <span>
                  <span className="block font-semibold">{c.label}</span>
                  <span className="block text-sm text-basalt-600">{c.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {allowed.length === 1 && <p className="mb-6 text-basalt-600">{config.description}</p>}

      <p id={`${uid}-req`} className="mb-5 text-sm text-basalt-500">
        Fields marked <span className="text-alert-600">*</span> are required.
      </p>

      {attempted && errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-6 rounded-md border border-alert-600/40 bg-alert-50 p-4 outline-none">
          <p className="flex items-center gap-2 font-semibold text-alert-600">
            <AlertTriangle aria-hidden className="size-4" />
            {errorList.length === 1 ? "1 field needs attention" : `${errorList.length} fields need attention`}
          </p>
          <ul className="mt-2 list-disc pl-5 text-[0.95rem] text-basalt-800">
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a
                  className="underline"
                  href={`#${fieldId(k)}`}
                  onClick={(e) => {
                    const el = document.getElementById(fieldId(k));
                    if (el) {
                      e.preventDefault();
                      el.focus();
                      el.scrollIntoView({ block: "center" });
                    }
                  }}
                >
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {config.fields.map((f) => (
          <DynamicField key={f.name} def={f} id={fieldId(`fields.${f.name}`)} value={values.fields[f.name] ?? ""} error={errors[`fields.${f.name}`]} onChange={(v) => setField(f.name, v)} />
        ))}

        <TextInput id={fieldId("name")} label="Your name" required autoComplete="name" value={values.name} error={errors.name} onChange={(v) => update({ name: v })} />
        <TextInput
          id={fieldId("phone")}
          label="Mobile number"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98220 12345"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => update({ phone: v })}
        />
        <TextInput
          id={fieldId("email")}
          label="Email"
          required={config.emailRequired}
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(v) => update({ email: v })}
        />
        <TextInput
          id={fieldId("organisation")}
          label={config.type === "field-trial" || config.type === "quote" ? "Farm, nursery or company" : "Company or organisation"}
          required={config.organisationRequired}
          autoComplete="organization"
          value={values.organisation}
          error={errors.organisation}
          onChange={(v) => update({ organisation: v })}
        />
        <div>
          <label htmlFor={fieldId("state")} className="field-label">
            State <Req />
          </label>
          <select
            id={fieldId("state")}
            className="field"
            value={values.state}
            aria-invalid={!!errors.state}
            aria-describedby={errors.state ? `${fieldId("state")}-err` : undefined}
            onChange={(e) => update({ state: e.target.value })}
          >
            <option value="">Choose a state</option>
            {indianStates.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>{OUTSIDE_INDIA}</option>
          </select>
          {errors.state && <p id={`${fieldId("state")}-err`} className="field-error">{errors.state}</p>}
        </div>
        <TextInput id={fieldId("district")} label={values.state === OUTSIDE_INDIA ? "Country and city" : "District or taluka"} value={values.district} onChange={(v) => update({ district: v })} />

        <div className="sm:col-span-2">
          <label htmlFor={fieldId("message")} className="field-label">
            {config.messageLabel} <Req />
          </label>
          <textarea
            id={fieldId("message")}
            className="field"
            placeholder={config.messagePlaceholder}
            value={values.message}
            maxLength={2000}
            aria-invalid={!!errors.message}
            aria-describedby={`${fieldId("message")}-count${errors.message ? ` ${fieldId("message")}-err` : ""}`}
            onChange={(e) => update({ message: e.target.value })}
          />
          <div className="flex justify-between gap-4">
            {errors.message ? <p id={`${fieldId("message")}-err`} className="field-error">{errors.message}</p> : <span />}
            <p id={`${fieldId("message")}-count`} className="field-hint num shrink-0">{values.message.length} / 2000</p>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fieldId("consent")} className="flex cursor-pointer gap-3">
            <input
              id={fieldId("consent")}
              type="checkbox"
              className="mt-1 size-4 shrink-0 accent-drip-600"
              checked={values.consent}
              aria-invalid={!!errors.consent}
              onChange={(e) => update({ consent: e.target.checked })}
            />
            <span className="text-[0.95rem] text-basalt-700">
              Sarovar may contact me by phone, WhatsApp or email about this enquiry. See the{" "}
              <Link className="link" href="/legal/privacy-policy/">
                privacy policy
              </Link>
              . <Req />
            </span>
          </label>
          {errors.consent && <p className="field-error">{errors.consent}</p>}
        </div>
      </div>

      {result?.status === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-md border border-alert-600/40 bg-alert-50 p-4 text-basalt-800">
          <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-alert-600" />
          <p>{result.message}</p>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {busy ? "Sending…" : config.submitLabel}
        </Button>
        <p className="text-sm text-basalt-500">We use these details only to respond to this enquiry.</p>
      </div>
    </form>
  );
}

function PreviewResult({ reference, summary }: { reference: string; summary: string }) {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const range = document.createRange();
      if (preRef.current) {
        range.selectNodeContents(preRef.current);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
  };
  return (
    <>
      <div className="flex gap-3 rounded-md border border-granule-100 bg-granule-50 p-4">
        <Eye aria-hidden className="mt-0.5 size-5 shrink-0 text-granule-700" />
        <div>
          <h2 className="text-xl text-granule-700">Almost done: send your enquiry to Sarovar</h2>
          <p className="mt-1 text-[0.95rem] text-granule-700">
            Your details are complete, but this website does not send enquiries automatically yet. Tap WhatsApp or email below — the message is already written for you.
          </p>
        </div>
      </div>
      <p className="mt-5 text-basalt-600">
        Reference <strong className="num text-basalt-900">{reference}</strong>
      </p>
      <pre ref={preRef} className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-md border border-gel-200 bg-gel-50 p-4 font-sans text-[0.93rem] text-basalt-800">
        {summary}
      </pre>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(summary)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-vine-600 px-5 font-semibold text-white hover:bg-vine-700"
        >
          <MessageCircle aria-hidden className="size-4" /> Send on WhatsApp
        </a>
        <a
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent(`Website enquiry ${reference}`)}&body=${encodeURIComponent(summary)}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-drip-600 px-5 font-semibold text-white hover:bg-drip-700"
        >
          <Mail aria-hidden className="size-4" /> Send by email
        </a>
        <Button variant="secondary" type="button" onClick={copy}>
          {copied ? <Check aria-hidden className="size-4 text-vine-600" /> : <ClipboardCopy aria-hidden className="size-4" />}
          {copied ? "Copied" : "Copy text"}
        </Button>
      </div>
    </>
  );
}

function Req() {
  return (
    <span className="text-alert-600" aria-hidden>
      *
    </span>
  );
}

function TextInput({
  id,
  label,
  value,
  onChange,
  error,
  required,
  hint,
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  hint?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {required && <Req />}
      </label>
      <input id={id} className="field" value={value} aria-required={required} aria-invalid={!!error} aria-describedby={describedBy} onChange={(e) => onChange(e.target.value)} {...rest} />
      {hint && !error && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}

function DynamicField({ def, id, value, onChange, error }: { def: FieldDef; id: string; value: string; onChange: (v: string) => void; error?: string }) {
  if (def.kind === "select") {
    return (
      <div className={def.half ? "" : "sm:col-span-2"}>
        <label htmlFor={id} className="field-label">
          {def.label} {def.required && <Req />}
        </label>
        <select id={id} className="field" value={value} aria-required={def.required} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose…</option>
          {def.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error && <p id={`${id}-err`} className="field-error">{error}</p>}
      </div>
    );
  }
  return (
    <div className={def.half ? "" : "sm:col-span-2"}>
      <TextInput
        id={id}
        label={def.label}
        required={def.required}
        hint={def.hint}
        placeholder={def.placeholder}
        type={def.kind === "number" ? "number" : "text"}
        inputMode={def.kind === "number" ? "numeric" : undefined}
        min={def.kind === "number" ? 0 : undefined}
        value={value}
        error={error}
        onChange={onChange}
      />
    </div>
  );
}
