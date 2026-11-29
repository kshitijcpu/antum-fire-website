import { site } from "@/config/site";

export type EnquiryPayload = {
  type?: "enquiry" | "newsletter";
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  industry?: string;
  message?: string;
  resume?: string;
  attachment?: string;
  honeypot?: string;
  tookMs?: number;
};

export type EnquiryResult = {
  ok: boolean;
  message?: string;
  demo?: boolean;
};

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^[+\d][\d\s\-()]{6,}$/;

const REQUEST_TIMEOUT_MS = 12_000;

/** Strip ASCII control characters and enforce length limits. */
function cleanText(value: string | undefined, maxLen: number): string {
  if (!value) return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/** Shared input styling across all site forms. */
export function inputClass(hasError?: string, compact = false) {
  const pad = compact ? "px-3.5 py-2.5" : "px-4 py-3";
  const ring = hasError
    ? "border-brand-red focus:border-brand-red focus:ring-brand-red/10"
    : "border-line focus:border-brand-orange focus:ring-brand-orange/10";
  return `w-full rounded-xl border bg-white ${pad} text-sm text-navy placeholder:text-muted/60 transition focus:outline-none focus:ring-4 ${ring}`;
}

/**
 * Submit any site form (Contact / Request a Quote, Job Application, or Newsletter).
 *
 * Works on static GoDaddy hosting via Formspree or Web3Forms
 * (configured in `src/config/site.ts` or `.env.local`).
 * When no provider is configured yet, succeeds in demo mode.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  // Honeypot trap: pretend success, do nothing
  if (payload.honeypot?.trim()) {
    return { ok: true };
  }

  // Bot speed guard (sub-second automated submissions)
  if (typeof payload.tookMs === "number" && payload.tookMs > 0 && payload.tookMs < 800) {
    return { ok: true };
  }

  const isNewsletter = payload.type === "newsletter";
  const email = cleanText(payload.email, 254);

  if (isNewsletter) {
    if (!email || !EMAIL_REGEX.test(email)) {
      return { ok: false, message: "Please enter a valid email address." };
    }
  } else {
    const name = cleanText(payload.name, 120);
    const phone = cleanText(payload.phone, 40);
    if (!name || !phone) {
      return { ok: false, message: "Please fill in the required fields." };
    }
    if (!PHONE_REGEX.test(phone)) {
      return { ok: false, message: "Please enter a valid phone number." };
    }
    if (email && !EMAIL_REGEX.test(email)) {
      return { ok: false, message: "Please enter a valid email address." };
    }
  }

  const resume = cleanText(payload.resume, 500);
  if (resume && /^(javascript|data|vbscript):/i.test(resume)) {
    return { ok: false, message: "Please enter a valid resume link or note." };
  }

  const record = {
    type: payload.type ?? "enquiry",
    name: cleanText(payload.name, 120) || "—",
    phone: cleanText(payload.phone, 40) || "—",
    email: email || "—",
    company: cleanText(payload.company, 160) || "—",
    industry: cleanText(payload.industry, 120) || "—",
    service:
      cleanText(payload.service, 160) ||
      (isNewsletter ? "Newsletter subscription" : "General enquiry"),
    message: cleanText(payload.message, 4000) || "—",
    resume: resume || undefined,
    attachment: cleanText(payload.attachment, 255) || undefined,
    submittedAt: new Date().toISOString(),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    if (site.formspreeEndpoint && isSafeHttpsUrl(site.formspreeEndpoint)) {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(record),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      return { ok: true };
    }

    if (site.web3formsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `${site.shortName} Website — ${record.service}`,
          ...record,
        }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Web3Forms ${res.status}`);
      return { ok: true };
    }

    // Demo mode (no external form endpoint configured yet)
    return { ok: true, demo: true };
  } catch {
    return {
      ok: false,
      message: `Could not send right now. Please try again or call ${site.phone}.`,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
