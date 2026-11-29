"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Loader2, X } from "lucide-react";

import { site } from "@/config/site";
import Lightbox from "@/components/ui/Lightbox";
import HoneypotField from "@/components/ui/HoneypotField";
import { inputClass, submitEnquiry } from "@/lib/contact";

/**
 * Careers — “Apply now” button + animated application modal.
 * Uses Lightbox for Escape/scroll-lock/backdrop handling and
 * includes resume, experience, and inline error feedback.
 */
export default function ApplyModal({ jobTitle }: { jobTitle: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    if (open) startedAt.current = Date.now();
  }, [open]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setStatus("loading");
    setErrorMsg("");

    const res = await submitEnquiry({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: `Careers: ${jobTitle}`,
      resume: String(fd.get("resume") ?? ""),
      message: `Experience: ${fd.get("experience") || "—"}\nNote: ${fd.get("note") || "—"}`,
      honeypot: String(fd.get("company_website") ?? ""),
      tookMs: Date.now() - startedAt.current,
    });

    if (res.ok) {
      setStatus("done");
    } else {
      setStatus("idle");
      setErrorMsg(res.message ?? "Could not submit application.");
    }
  };

  const field = inputClass();

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStatus("idle");
          setErrorMsg("");
          setOpen(true);
        }}
        className="btn-gradient shrink-0 self-start rounded-full px-6 py-2.5 text-xs font-semibold sm:self-center"
        aria-haspopup="dialog"
      >
        Apply Now
      </button>

      <Lightbox open={open} onClose={() => setOpen(false)} label={`Apply for ${jobTitle}`}>
        <div className="relative mx-auto max-w-lg">
          <span className="gradient-line absolute inset-x-0 top-0 h-1" aria-hidden="true" />

          <div className="flex items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] text-brand-red uppercase">
                Application
              </p>
              <h2 className="mt-1 font-heading text-lg font-bold text-navy">{jobTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close application form"
              className="rounded-full border border-line p-2 text-muted transition hover:border-brand-red hover:text-brand-red"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {status === "done" ? (
            <div className="flex flex-col items-center px-6 py-12 text-center" role="status">
              <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-white">
                <Check className="size-7" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-lg font-bold text-navy">Application received!</h3>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Thanks — if your profile fits, our team will reach out within 5 working days.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full border-2 border-navy px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4 px-6 pt-5 pb-6">
              <HoneypotField />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-navy">Name *</span>
                  <input name="name" required placeholder="Your name" className={field} />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-navy">Phone *</span>
                  <input name="phone" type="tel" required placeholder={site.phone} className={field} />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium text-navy">Email *</span>
                  <input name="email" type="email" required placeholder={site.email} className={field} />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium text-navy">Experience</span>
                  <input name="experience" placeholder="e.g. 4 years in fire sprinkler projects" className={field} />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium text-navy">Why ANTUM?</span>
                  <textarea name="note" rows={3} placeholder="A few lines about you…" className={`${field} resize-y`} />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="mb-1.5 block font-medium text-navy">
                    Resume <span className="font-normal text-muted">(link or note)</span>
                  </span>
                  <input name="resume" placeholder="Drive link / portfolio URL" className={field} />
                </label>
              </div>
              {errorMsg && (
                <p role="alert" className="rounded-xl border border-brand-red/30 bg-brand-red/5 px-4 py-2.5 text-xs text-brand-red">
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-70"
              >
                {status === "loading" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                Submit application
              </button>
            </form>
          )}
        </div>
      </Lightbox>
    </>
  );
}
