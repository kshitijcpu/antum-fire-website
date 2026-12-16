import { site } from "@/config/site";
import {
  ALLOWED_ATTACHMENT_RE,
  EMAIL_REGEX,
  MAX_ATTACHMENT_BYTES,
  PHONE_REGEX,
  validateEnquiryFields,
  type EnquiryPayload,
  type EnquiryResult,
} from "@/lib/contact-validation";

export {
  ALLOWED_ATTACHMENT_RE,
  EMAIL_REGEX,
  MAX_ATTACHMENT_BYTES,
  PHONE_REGEX,
  type EnquiryPayload,
  type EnquiryResult,
};

const REQUEST_TIMEOUT_MS = 15_000;

/** Shared input styling across all site forms. */
export function inputClass(hasError?: string, compact = false) {
  const pad = compact ? "px-3.5 py-2.5" : "px-4 py-3";
  const ring = hasError
    ? "border-brand-red focus:border-brand-red focus:ring-brand-red/10"
    : "border-line focus:border-brand-orange focus:ring-brand-orange/10";
  return `w-full rounded-xl border bg-white ${pad} text-sm text-navy placeholder:text-muted/60 transition focus:outline-none focus:ring-4 ${ring}`;
}

/**
 * Submit any site enquiry form (Contact / Request a Quote)
 * to the Next.js `/api/contact/` backend with multipart attachment support.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResult> {
  if (payload.honeypot?.trim()) {
    return { ok: true };
  }

  if (typeof payload.tookMs === "number" && payload.tookMs > 0 && payload.tookMs < 800) {
    return { ok: true };
  }

  const validated = validateEnquiryFields(payload);
  if (!validated.ok) {
    return { ok: false, message: validated.message };
  }

  const body = new FormData();
  body.set("name", validated.data.name);
  body.set("email", validated.data.email);
  body.set("phone", validated.data.phone);
  body.set("company", validated.data.company === "—" ? "" : validated.data.company);
  body.set("industry", validated.data.industry === "—" ? "" : validated.data.industry);
  body.set("service", validated.data.service);
  body.set("message", validated.data.message);
  if (typeof payload.tookMs === "number") {
    body.set("tookMs", String(payload.tookMs));
  }
  if (payload.attachmentFile) {
    body.set("attachment", payload.attachmentFile);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch("/api/contact/", {
      method: "POST",
      body,
      signal: controller.signal,
    });
    const data = (await res.json().catch(() => ({}))) as EnquiryResult;

    if (!res.ok || !data.ok) {
      return {
        ok: false,
        message:
          data.message ??
          `Could not send right now. Please try again or call ${site.phones.map((p) => p.display).join(" / ")}.`,
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      message: `Could not send right now. Please try again or call ${site.phones.map((p) => p.display).join(" / ")}.`,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
