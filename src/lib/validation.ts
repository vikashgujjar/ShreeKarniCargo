/** Shared client + server validation for enquiry forms (no extra deps). */

export type FieldRule = {
  required?: boolean;
  label: string;
  kind?: "email" | "phone" | "text";
  max?: number;
  min?: number;
};

export type Errors<T extends string> = Partial<Record<T, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts 10-digit Indian mobiles with optional +91 / 0 prefix, spaces or dashes;
// also tolerates international numbers of 8–15 digits.
const PHONE_DIGITS = /^\+?\d{8,15}$/;

export function validateField(value: string, rule: FieldRule): string | undefined {
  const v = value.trim();
  if (!v) return rule.required ? `Please enter your ${rule.label.toLowerCase()}.` : undefined;
  if (rule.min && v.length < rule.min)
    return `${rule.label} should be at least ${rule.min} characters.`;
  if (rule.max && v.length > rule.max)
    return `${rule.label} should be under ${rule.max} characters.`;
  if (rule.kind === "email" && !EMAIL.test(v))
    return "That email doesn't look right — please check it (e.g. name@company.com).";
  if (rule.kind === "phone" && !PHONE_DIGITS.test(v.replace(/[\s()-]/g, "")))
    return "Please enter a valid phone number, e.g. +91 98765 43210.";
  return undefined;
}

export function validateAll<T extends string>(
  data: Record<string, string>,
  rules: Record<T, FieldRule>,
): Errors<T> {
  const errors: Errors<T> = {};
  for (const key of Object.keys(rules) as T[]) {
    const msg = validateField(data[key] ?? "", rules[key]);
    if (msg) errors[key] = msg;
  }
  return errors;
}

export const quoteRules = {
  name: { label: "Name", required: true, min: 2, max: 80 },
  phone: { label: "Phone number", required: true, kind: "phone" },
  email: { label: "Email", kind: "email", max: 120 },
  pickup: { label: "Pickup location", required: true, min: 2, max: 120 },
  delivery: { label: "Delivery location", required: true, min: 2, max: 120 },
  cargoType: { label: "Cargo type", required: true },
  weight: { label: "Approximate weight", max: 60 },
  vehicle: { label: "Vehicle requirement" },
  details: { label: "Additional details", max: 1500 },
} satisfies Record<string, FieldRule>;

export const contactRules = {
  name: { label: "Name", required: true, min: 2, max: 80 },
  phone: { label: "Phone number", required: true, kind: "phone" },
  email: { label: "Email", kind: "email", max: 120 },
  subject: { label: "Subject", required: true },
  message: { label: "Message", required: true, min: 10, max: 2000 },
} satisfies Record<string, FieldRule>;

/** Compact hero "freight ticket" form. */
export const quickQuoteRules = {
  pickup: { label: "Pickup city", required: true, min: 2, max: 120 },
  delivery: { label: "Delivery city", required: true, min: 2, max: 120 },
  cargoType: { label: "Cargo type", required: true },
  name: { label: "Name", required: true, min: 2, max: 80 },
  phone: { label: "Phone number", required: true, kind: "phone" },
} satisfies Record<string, FieldRule>;

export type QuoteField = keyof typeof quoteRules;
export type QuickQuoteField = keyof typeof quickQuoteRules;
export type ContactField = keyof typeof contactRules;

export const cargoTypes = [
  "General / Commercial goods",
  "FMCG / Retail stock",
  "Industrial materials",
  "Machinery / Equipment",
  "Furniture / Household",
  "Construction materials",
  "Other",
];

export const vehicleOptions = [
  "Not sure — please recommend",
  "Small commercial vehicle",
  "Medium truck",
  "Large truck / Container",
  "Open body truck",
  "Closed body truck",
  "Trailer",
];
