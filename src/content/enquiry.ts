import type { EnquiryType } from "./types";
import { products } from "./products";
import { crops } from "./crops";

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  kind: "text" | "select" | "number" | "textarea";
  options?: FieldOption[];
  required?: boolean;
  hint?: string;
  placeholder?: string;
  /** half-width on larger screens */
  half?: boolean;
}

export interface EnquiryConfig {
  type: EnquiryType;
  label: string;
  description: string;
  emailRequired: boolean;
  organisationRequired: boolean;
  messageLabel: string;
  messagePlaceholder: string;
  fields: FieldDef[];
  submitLabel: string;
}

const productOptions: FieldOption[] = [
  ...products.map((p) => ({ value: p.slug, label: p.name })),
  { value: "not-sure", label: "Not sure yet" },
];

const cropOptions: FieldOption[] = [
  ...crops.filter((c) => c.group !== "Practice").map((c) => ({ value: c.slug, label: c.name })),
  { value: "other", label: "Other crop" },
];

export const enquiryConfigs: EnquiryConfig[] = [
  {
    type: "general",
    label: "General enquiry",
    description: "Questions about Sarovar, our products or this website.",
    emailRequired: false,
    organisationRequired: false,
    messageLabel: "Your question",
    messagePlaceholder: "What would you like to know?",
    fields: [],
    submitLabel: "Send enquiry",
  },
  {
    type: "technical",
    label: "Technical consultation & documents",
    description: "Grade selection, application advice, water or soil questions, and TDS / CoA / SDS requests.",
    emailRequired: true,
    organisationRequired: false,
    messageLabel: "Describe your application",
    messagePlaceholder: "Crop or product you make, soil or liquid type, water quality, what you want to achieve…",
    fields: [
      { name: "product", label: "Product", kind: "select", options: productOptions, required: true, half: true },
      {
        name: "documents",
        label: "Documents needed",
        kind: "select",
        half: true,
        options: [
          { value: "none", label: "No documents" },
          { value: "TDS", label: "Technical Data Sheet" },
          { value: "COA", label: "Certificate of Analysis" },
          { value: "SDS", label: "Safety Data Sheet" },
          { value: "all", label: "TDS, CoA and SDS" },
        ],
      },
    ],
    submitLabel: "Request consultation",
  },
  {
    type: "quote",
    label: "Samples & quotations",
    description: "Prices and samples for farms, nurseries, plantations and trade buyers.",
    emailRequired: false,
    organisationRequired: false,
    messageLabel: "Anything else we should know",
    messagePlaceholder: "Crop, delivery timing, packing preference…",
    fields: [
      {
        name: "requestKind",
        label: "I need",
        kind: "select",
        required: true,
        half: true,
        options: [
          { value: "quotation", label: "A quotation" },
          { value: "sample", label: "A sample" },
          { value: "both", label: "A sample and a quotation" },
        ],
      },
      { name: "product", label: "Product", kind: "select", options: productOptions, required: true, half: true },
      { name: "quantity", label: "Quantity", kind: "text", required: true, half: true, placeholder: "e.g. 25 kg, 2 tonnes", hint: "An estimate is fine." },
      { name: "crop", label: "Crop or use", kind: "text", half: true, placeholder: "e.g. Grapes, nursery, gel packs" },
    ],
    submitLabel: "Request quotation",
  },
  {
    type: "bulk-oem",
    label: "Bulk, OEM & export",
    description: "Scheduled bulk supply, private label, contract manufacturing and export.",
    emailRequired: true,
    organisationRequired: true,
    messageLabel: "Specification and requirements",
    messagePlaceholder: "Target properties and test methods, packing, destination port or plant, certifications needed…",
    fields: [
      { name: "product", label: "Product", kind: "select", options: productOptions, required: true, half: true },
      {
        name: "sector",
        label: "Industry",
        kind: "select",
        required: true,
        half: true,
        options: [
          { value: "agriculture", label: "Agriculture & horticulture" },
          { value: "forestry-landscaping", label: "Forestry & landscaping" },
          { value: "cold-chain", label: "Cold chain & packaging" },
          { value: "industrial", label: "Industrial" },
          { value: "personal-hygiene", label: "Personal hygiene" },
          { value: "other", label: "Other" },
        ],
      },
      { name: "annualVolume", label: "Expected annual volume", kind: "text", required: true, half: true, placeholder: "e.g. 50 tonnes / year" },
      {
        name: "supplyModel",
        label: "Supply model",
        kind: "select",
        half: true,
        options: [
          { value: "bulk", label: "Bulk supply" },
          { value: "oem", label: "OEM / custom development" },
          { value: "private-label", label: "Private label" },
          { value: "contract", label: "Contract manufacturing" },
          { value: "export", label: "Export" },
        ],
      },
    ],
    submitLabel: "Send bulk enquiry",
  },
  {
    type: "field-trial",
    label: "Field trial request",
    description: "Run a demonstration plot with Sarovar's team on your farm or institution's land.",
    emailRequired: false,
    organisationRequired: false,
    messageLabel: "About your farm",
    messagePlaceholder: "Soil type, water source, current irrigation schedule, what you want to compare…",
    fields: [
      { name: "crop", label: "Crop", kind: "select", options: cropOptions, required: true, half: true },
      { name: "area", label: "Area available for the trial", kind: "text", required: true, half: true, placeholder: "e.g. 1 acre" },
      {
        name: "irrigation",
        label: "Irrigation",
        kind: "select",
        required: true,
        half: true,
        options: [
          { value: "drip", label: "Drip" },
          { value: "sprinkler", label: "Sprinkler" },
          { value: "flood", label: "Flood / furrow" },
          { value: "rainfed", label: "Rainfed" },
        ],
      },
    ],
    submitLabel: "Request field trial",
  },
  {
    type: "partner",
    label: "Dealer, distributor & partnerships",
    description: "Agricultural dealers, industrial distributors, OEM and institutional partners.",
    emailRequired: true,
    organisationRequired: true,
    messageLabel: "About your business",
    messagePlaceholder: "Current products and brands you handle, customer base, storage, team size…",
    fields: [
      {
        name: "partnerType",
        label: "Partnership type",
        kind: "select",
        required: true,
        half: true,
        options: [
          { value: "agri-dealer", label: "Agricultural dealer" },
          { value: "industrial-distributor", label: "Industrial distributor" },
          { value: "export", label: "Bulk supply & export" },
          { value: "oem", label: "OEM & private label" },
          { value: "institutional", label: "Institutional / research partner" },
        ],
      },
      { name: "territory", label: "Territory you cover", kind: "text", required: true, half: true, placeholder: "Districts, states or countries" },
      { name: "yearsInBusiness", label: "Years in business", kind: "number", half: true },
      { name: "gstin", label: "GSTIN", kind: "text", half: true, hint: "Optional at this stage.", placeholder: "15-character GSTIN" },
    ],
    submitLabel: "Submit application",
  },
  {
    type: "support",
    label: "Customer support & feedback",
    description: "Help with a product you have bought, a delivery, or feedback on our service.",
    emailRequired: false,
    organisationRequired: false,
    messageLabel: "How can we help?",
    messagePlaceholder: "What happened, when, and what you need from us.",
    fields: [
      {
        name: "topic",
        label: "Topic",
        kind: "select",
        required: true,
        half: true,
        options: [
          { value: "usage", label: "Help using a product" },
          { value: "delivery", label: "Order or delivery" },
          { value: "quality", label: "Product quality concern" },
          { value: "feedback", label: "Feedback or suggestion" },
        ],
      },
      { name: "invoice", label: "Invoice or batch number", kind: "text", half: true, hint: "If you have it." },
    ],
    submitLabel: "Send to support",
  },
];

export function getEnquiryConfig(type: string | null | undefined): EnquiryConfig {
  return enquiryConfigs.find((c) => c.type === type) ?? enquiryConfigs[0];
}

export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const OUTSIDE_INDIA = "Outside India";
