import { enquiryEndpoint } from "@/content/site";
import type { ContactValues } from "./validation";
import { normalisePhone } from "./validation";

export interface EnquiryPayload extends Omit<ContactValues, "consent"> {
  reference: string;
  type: string;
  consent: true;
  source: string;
  submittedAt: string;
}

export type SubmitResult =
  | { status: "sent"; reference: string }
  | { status: "preview"; reference: string; summary: string }
  | { status: "error"; message: string };

export function makeReference(date = new Date(), rand: () => number = Math.random) {
  const d = date.toISOString().slice(0, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += alphabet[Math.floor(rand() * alphabet.length)];
  return `SH-${d}-${s}`;
}

export function buildPayload(type: string, v: ContactValues, source: string): EnquiryPayload {
  return {
    reference: makeReference(),
    type,
    name: v.name.trim(),
    phone: normalisePhone(v.phone) ?? v.phone.trim(),
    email: v.email.trim(),
    organisation: v.organisation.trim(),
    state: v.state,
    district: v.district.trim(),
    message: v.message.trim(),
    fields: Object.fromEntries(Object.entries(v.fields).filter(([, val]) => val && val.trim())),
    consent: true,
    source,
    submittedAt: new Date().toISOString(),
  };
}

export function summarise(p: EnquiryPayload, typeLabel: string, fieldLabels: Record<string, string>) {
  const lines = [
    `Sarovar Hydrogel enquiry ${p.reference}`,
    `Type: ${typeLabel}`,
    `Name: ${p.name}`,
    `Mobile: ${p.phone}`,
    p.email ? `Email: ${p.email}` : null,
    p.organisation ? `Organisation: ${p.organisation}` : null,
    `Location: ${[p.district, p.state].filter(Boolean).join(", ")}`,
    ...Object.entries(p.fields).map(([k, val]) => `${fieldLabels[k] ?? k}: ${val}`),
    "",
    p.message,
  ];
  return lines.filter((l): l is string => l !== null).join("\n");
}

/**
 * Sends the enquiry to NEXT_PUBLIC_ENQUIRY_ENDPOINT. Without an endpoint nothing is
 * transmitted and the caller is told so (status "preview").
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
  summary: string,
  opts: { endpoint?: string; fetchImpl?: typeof fetch; timeoutMs?: number } = {},
): Promise<SubmitResult> {
  const endpoint = opts.endpoint ?? enquiryEndpoint;
  if (!endpoint) return { status: "preview", reference: payload.reference, summary };
  const f = opts.fetchImpl ?? fetch;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 15000);
  try {
    const res = await f(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    });
    if (!res.ok) return { status: "error", message: `The enquiry service responded with an error (${res.status}). Your details are still here — try again.` };
    return { status: "sent", reference: payload.reference };
  } catch {
    return { status: "error", message: "We couldn't reach the enquiry service. Check your connection; your details are still here — try again." };
  } finally {
    clearTimeout(timer);
  }
}
