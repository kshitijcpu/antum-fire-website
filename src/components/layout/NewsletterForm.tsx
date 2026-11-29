"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

import HoneypotField from "@/components/ui/HoneypotField";
import { submitEnquiry } from "@/lib/contact";

/** Newsletter signup embedded in the footer. */
export default function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [email, setEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setStatus("loading");
    setErrorMsg("");

    const res = await submitEnquiry({
      type: "newsletter",
      email,
      honeypot: String(fd.get("company_website") ?? ""),
    });

    if (res.ok) {
      setStatus("done");
      setEmail("");
    } else {
      setStatus("idle");
      setErrorMsg(res.message ?? "Please enter a valid email address.");
    }
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 rounded-xl border border-brand-orange/30 bg-brand-orange/10 px-4 py-3 text-sm font-medium text-white"
            role="status"
          >
            <Check className="size-4 text-brand-orange" aria-hidden="true" />
            You&apos;re subscribed — welcome aboard!
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            className="flex flex-col gap-3 sm:flex-row"
            exit={{ opacity: 0, y: -8 }}
          >
            <HoneypotField />
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 transition focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/30"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-70"
            >
              {status === "loading" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              Subscribe
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {errorMsg && (
        <p role="alert" className="mt-2 text-xs text-brand-orange">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
