import { describe, expect, it } from "vitest";
import { normalisePhone, validateEnquiry, type ContactValues } from "@/lib/validation";
import { buildPayload, submitEnquiry, summarise } from "@/lib/enquiry";

const base: ContactValues = {
  name: "Ramesh Patil",
  phone: "+91 98220 12345",
  email: "",
  organisation: "",
  state: "Maharashtra",
  district: "Nashik",
  message: "Need hydrogel for 2 acres of grapes.",
  consent: true,
  fields: { product: "potassium-polyacrylate" },
};
const rules = { emailRequired: false, organisationRequired: false, requiredFields: [{ name: "product", label: "Product" }] };

describe("phone", () => {
  it("normalises Indian mobiles", () => {
    expect(normalisePhone("+91 98220 12345")).toBe("9822012345");
    expect(normalisePhone("09822012345")).toBe("9822012345");
    expect(normalisePhone("98220-12345")).toBe("9822012345");
  });
  it("rejects landline-like and short numbers", () => {
    expect(normalisePhone("12345")).toBeNull();
    expect(normalisePhone("5822012345")).toBeNull();
  });
});

describe("validateEnquiry", () => {
  it("accepts a valid enquiry", () => {
    expect(validateEnquiry(base, rules)).toEqual({});
  });
  it("flags each missing required field", () => {
    const e = validateEnquiry({ ...base, name: "", phone: "", state: "", message: "", consent: false, fields: {} }, rules);
    expect(Object.keys(e).sort()).toEqual(["consent", "fields.product", "message", "name", "phone", "state"]);
  });
  it("requires email and organisation when the type needs them", () => {
    const e = validateEnquiry(base, { ...rules, emailRequired: true, organisationRequired: true });
    expect(e.email).toBeTruthy();
    expect(e.organisation).toBeTruthy();
  });
  it("rejects malformed email even when optional", () => {
    expect(validateEnquiry({ ...base, email: "ramesh@" }, rules).email).toBeTruthy();
  });
});

describe("submitEnquiry", () => {
  const payload = buildPayload("quote", base, "/contact/");
  const summary = summarise(payload, "Samples & quotations", { product: "Product" });
  it("returns preview and sends nothing when no endpoint is configured", async () => {
    let called = false;
    const r = await submitEnquiry(payload, summary, { endpoint: "", fetchImpl: (async () => { called = true; return new Response(); }) as typeof fetch });
    expect(r.status).toBe("preview");
    expect(called).toBe(false);
  });
  it("reports sent on 2xx and error on failure", async () => {
    const ok = await submitEnquiry(payload, summary, { endpoint: "https://x.test", fetchImpl: (async () => new Response("{}", { status: 201 })) as typeof fetch });
    expect(ok.status).toBe("sent");
    const bad = await submitEnquiry(payload, summary, { endpoint: "https://x.test", fetchImpl: (async () => new Response("", { status: 500 })) as typeof fetch });
    expect(bad.status).toBe("error");
    const net = await submitEnquiry(payload, summary, { endpoint: "https://x.test", fetchImpl: (async () => { throw new Error("offline"); }) as typeof fetch });
    expect(net.status).toBe("error");
  });
  it("summary includes reference and normalised phone", () => {
    expect(summary).toContain(payload.reference);
    expect(summary).toContain("9822012345");
    expect(payload.reference).toMatch(/^SH-\d{8}-[A-Z2-9]{4}$/);
  });
});
