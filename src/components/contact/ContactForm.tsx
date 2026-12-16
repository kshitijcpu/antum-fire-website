"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Paperclip, Send } from "lucide-react";

import { serviceInterestOptions } from "@/config/data";
import { site } from "@/config/site";
import HoneypotField from "@/components/ui/HoneypotField";
import {
  ALLOWED_ATTACHMENT_RE,
  EMAIL_REGEX,
  MAX_ATTACHMENT_BYTES,
  PHONE_REGEX,
  inputClass,
  submitEnquiry,
} from "@/lib/contact";

type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "attachment", string>>;

/**
 * CONTACT — enquiry form with client-side validation, inline errors,
 * loading button and animated success.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [enquiryId, setEnquiryId] = useState("");
  const [fileName, setFileName] = useState("");
  const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (name.length < 2) e.name = "Please enter your full name.";
    if (!email) e.email = "We need an email to reply to.";
    else if (!EMAIL_REGEX.test(email)) e.email = "That email doesn’t look right.";
    if (!phone) e.phone = "A contact number is required.";
    else if (!PHONE_REGEX.test(phone)) e.phone = "Enter a valid phone number.";
    if (message.length < 10) e.message = "Tell us a little more (10+ characters).";
    return e;
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);

    if (fd.get("company_website")) {
      setStatus("done");
      return;
    }

    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setStatus("loading");
    setErrorMsg("");

    const res = await submitEnquiry({
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? "") || "General enquiry",
      message: String(fd.get("message") ?? ""),
      attachment: fileName || undefined,
      attachmentFile,
      honeypot: String(fd.get("company_website") ?? ""),
      tookMs: Date.now() - startedAt.current,
    });

    if (res.ok) {
      setStatus("done");
      setEnquiryId(res.id ?? "");
      form.reset();
      setFileName("");
      setAttachmentFile(null);
    } else {
      setStatus("error");
      setErrorMsg(
        res.message ??
          `We couldn't send that right now — please try again or call ${site.phones.map((p) => p.display).join(" / ")}.`,
      );
    }
  };

  /* ── Success state (animated) ── */
  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-line bg-white p-8 text-center shadow-card"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
          className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-white shadow-glow"
        >
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </motion.span>
        <h3 className="mt-5 font-heading text-xl font-bold text-navy">Message sent!</h3>
        {enquiryId && (
          <p className="mt-1.5 rounded-full bg-offwhite px-3 py-1 text-xs font-semibold text-navy">
            Reference ID: {enquiryId}
          </p>
        )}
        <p className="mt-2 max-w-sm text-sm text-muted">
          Thanks — a specialist will get back to you within one business hour. For anything
          urgent, call{" "}
          <a href={site.phones[0].href} className="font-semibold text-brand-red hover:underline">
            {site.phones[0].display}
          </a>{" "}
          or{" "}
          <a href={site.phones[1].href} className="font-semibold text-brand-red hover:underline">
            {site.phones[1].display}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 rounded-full border-2 border-navy px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  /* ── Form ── */
  return (
    <form
      ref={formRef}
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8"
      aria-describedby="contact-form-note"
    >
      <HoneypotField />
      <p className="mb-1 text-xs font-semibold tracking-[0.18em] text-brand-red uppercase">
        Get a custom proposal
      </p>
      <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Request a Quote</h2>
      <p id="contact-form-note" className="mt-1.5 text-sm text-muted">
        Fields marked <span className="text-brand-red">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy">
            Name <span className="text-brand-red">*</span>
          </span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <motion.span
              id="err-name"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 flex items-center gap-1 text-xs text-brand-red"
              role="alert"
            >
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {errors.name}
            </motion.span>
          )}
        </label>

        {/* Company */}
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy">Company</span>
          <input name="company" type="text" autoComplete="organization" placeholder="Company name" className={inputClass()} />
        </label>

        {/* Email */}
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy">
            Email <span className="text-brand-red">*</span>
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder={site.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <motion.span
              id="err-email"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 flex items-center gap-1 text-xs text-brand-red"
              role="alert"
            >
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {errors.email}
            </motion.span>
          )}
        </label>

        {/* Phone */}
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy">
            Phone <span className="text-brand-red">*</span>
          </span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={site.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={inputClass(errors.phone)}
          />
          {errors.phone && (
            <motion.span
              id="err-phone"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 flex items-center gap-1 text-xs text-brand-red"
              role="alert"
            >
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {errors.phone}
            </motion.span>
          )}
        </label>

        {/* Service */}
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium text-navy">Service interested in</span>
          <select name="service" defaultValue="" className={inputClass()}>
            <option value="">Select a service…</option>
            {serviceInterestOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Other / not sure">Other / not sure</option>
          </select>
        </label>

        {/* Message */}
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium text-navy">
            Message <span className="text-brand-red">*</span>
          </span>
          <textarea
            name="message"
            rows={5}
            placeholder="Site type, area, systems of interest, timeline…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "err-message" : undefined}
            className={`${inputClass(errors.message)} resize-y`}
          />
          {errors.message && (
            <motion.span
              id="err-message"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 flex items-center gap-1 text-xs text-brand-red"
              role="alert"
            >
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {errors.message}
            </motion.span>
          )}
        </label>

        {/* Optional file reference */}
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium text-navy">
            Attachment <span className="font-normal text-muted">(optional — PDF, DWG, JPG, PNG, XLSX up to 10 MB)</span>
          </span>
          <div className="flex items-center gap-3">
            <input
              type="file"
              name="attachment"
              accept=".pdf,.dwg,.jpg,.jpeg,.png,.xlsx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                  setFileName("");
                  setAttachmentFile(null);
                  setErrors((prev) => ({ ...prev, attachment: undefined }));
                  return;
                }
                if (!ALLOWED_ATTACHMENT_RE.test(file.name)) {
                  e.target.value = "";
                  setFileName("");
                  setAttachmentFile(null);
                  setErrors((prev) => ({
                    ...prev,
                    attachment: "Allowed formats: PDF, DWG, JPG, PNG, or XLSX.",
                  }));
                  return;
                }
                if (file.size > MAX_ATTACHMENT_BYTES) {
                  e.target.value = "";
                  setFileName("");
                  setAttachmentFile(null);
                  setErrors((prev) => ({
                    ...prev,
                    attachment: "File must be 10 MB or smaller.",
                  }));
                  return;
                }
                setErrors((prev) => ({ ...prev, attachment: undefined }));
                setFileName(file.name);
                setAttachmentFile(file);
              }}
              className="block w-full text-xs text-muted file:mr-3 file:rounded-full file:border-0 file:bg-offwhite file:px-4 file:py-2 file:text-xs file:font-semibold file:text-navy hover:file:bg-line/70"
            />
          </div>
          {errors.attachment && (
            <span className="mt-1.5 flex items-center gap-1 text-xs text-brand-red" role="alert">
              <AlertCircle className="size-3.5" aria-hidden="true" />
              {errors.attachment}
            </span>
          )}
          {fileName && (
            <span className="mt-1.5 flex items-center gap-1 text-xs font-medium text-brand-red">
              <Paperclip className="size-3.5" aria-hidden="true" />
              {fileName}
            </span>
          )}
        </label>
      </div>

      {/* Submit */}
      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-4 rounded-xl border border-brand-red/30 bg-brand-red/5 px-4 py-3 text-xs text-brand-red"
          >
            {errorMsg}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-gradient btn-shine mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold shadow-sm disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
