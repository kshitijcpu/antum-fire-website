export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^[+\d][\d\s\-()]{6,}$/;

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
export const ALLOWED_ATTACHMENT_RE = /\.(pdf|dwg|jpe?g|png|xlsx)$/i;

export type EnquiryPayload = {
  type?: "enquiry";
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  industry?: string;
  message?: string;
  attachment?: string;
  attachmentFile?: File | null;
  honeypot?: string;
  tookMs?: number;
};

export type EnquiryResult = {
  ok: boolean;
  id?: string;
  saved?: boolean;
  emailed?: boolean;
  message?: string;
};

export type NormalizedEnquiry = {
  type: "enquiry";
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  service: string;
  message: string;
};

/** Strip ASCII control characters and enforce length limits. */
export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

/** Validate and normalize incoming enquiry fields (shared by client & API). */
export function validateEnquiryFields(input: {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  industry?: unknown;
  service?: unknown;
  message?: unknown;
}): { ok: true; data: NormalizedEnquiry } | { ok: false; message: string } {
  const name = cleanText(input.name, 120);
  const email = cleanText(input.email, 254);
  const phone = cleanText(input.phone, 40);
  const company = cleanText(input.company, 160);
  const industry = cleanText(input.industry, 120);
  const service = cleanText(input.service, 160) || "General enquiry";
  const message = cleanText(input.message, 4000);

  if (name.length < 2) {
    return { ok: false, message: "Please enter your full name." };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  if (!phone || !PHONE_REGEX.test(phone)) {
    return { ok: false, message: "Please enter a valid phone number." };
  }
  if (message.length < 10) {
    return { ok: false, message: "Please share at least 10 characters in your message." };
  }

  return {
    ok: true,
    data: {
      type: "enquiry",
      name,
      email,
      phone,
      company: company || "—",
      industry: industry || "—",
      service,
      message,
    },
  };
}
