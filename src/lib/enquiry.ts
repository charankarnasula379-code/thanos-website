import { ENQUIRY_TYPES, type EnquiryType } from "@/data/company";

/** Shared between the browser form and the API route so both validate identically. */
export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  message: string;
  /** honeypot - must stay empty */
  website?: string;
}

export type EnquiryErrors = Partial<Record<"name" | "email" | "phone" | "enquiryType" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

export function validateEnquiry(input: Partial<Record<keyof EnquiryPayload, unknown>>): {
  ok: boolean;
  errors: EnquiryErrors;
  value?: EnquiryPayload;
} {
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = s(input.name);
  const email = s(input.email);
  const phone = s(input.phone);
  const enquiryType = s(input.enquiryType);
  const message = s(input.message);
  const errors: EnquiryErrors = {};

  if (name.length < 2 || name.length > 100) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email) || email.length > 160) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!(ENQUIRY_TYPES as readonly string[]).includes(enquiryType)) errors.enquiryType = "Please choose an enquiry type.";
  if (message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > 3000) errors.message = "Message is too long (3000 characters max).";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, errors, value: { name, email, phone, enquiryType: enquiryType as EnquiryType, message } };
}