"use client";

import { ArrowUp } from "lucide-react";

/** Smooth “Back to top” control in the footer copyright bar. */
export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 font-semibold text-white/70 transition-colors hover:border-brand-orange hover:text-brand-orange"
      aria-label="Back to top"
    >
      <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
      Back to top
    </button>
  );
}
