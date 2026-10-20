export interface ContactValues {
  name: string;
  phone: string;
  email: string;
  organisation: string;
  state: string;
  district: string;
  message: string;
  consent: boolean;
  fields: Record<string, string>;
}

export interface ValidationRules {
  emailRequired: boolean;
  organisationRequired: boolean;
  requiredFields: { name: string; label: string }[];
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts 10-digit Indian mobiles (6–9 start) with optional +91 / 0 prefix, spaces or dashes. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? m[1] : null;
}

export function isValidEmail(raw: string) {
  return EMAIL.test(raw.trim());
}

export function validateEnquiry(v: ContactValues, rules: ValidationRules): Record<string, string> {
  const e: Record<string, string> = {};
  const name = v.name.trim();
  if (!name) e.name = "Enter your name.";
  else if (name.length < 2 || name.length > 80) e.name = "Name should be 2 to 80 characters.";

  if (!v.phone.trim()) e.phone = "Enter a mobile number so we can call you back.";
  else if (!normalisePhone(v.phone)) e.phone = "Enter a 10-digit Indian mobile number, e.g. 98220 12345.";

  if (rules.emailRequired && !v.email.trim()) e.email = "Enter your email address for documents and quotations.";
  else if (v.email.trim() && !isValidEmail(v.email)) e.email = "Enter an email address like name@company.com.";

  if (rules.organisationRequired && !v.organisation.trim()) e.organisation = "Enter your company or organisation name.";
  if (!v.state) e.state = "Choose your state.";

  const msg = v.message.trim();
  if (!msg) e.message = "Add a short message so we can prepare before we contact you.";
  else if (msg.length < 10) e.message = "Add a little more detail (at least 10 characters).";
  else if (msg.length > 2000) e.message = "Keep the message under 2,000 characters.";

  for (const f of rules.requiredFields) {
    if (!v.fields[f.name]?.trim()) e[`fields.${f.name}`] = `${f.label} is required.`;
  }
  if (!v.consent) e.consent = "Tick the box to let us contact you about this enquiry.";
  return e;
}
