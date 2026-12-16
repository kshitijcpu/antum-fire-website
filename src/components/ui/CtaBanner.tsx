import Link from "next/link";
import { Phone } from "lucide-react";

import { site } from "@/config/site";
import Magnetic from "./Magnetic";

/**
 * Shared closing CTA banner — red→orange gradient band used at the
 * bottom of most pages, routing visitors to the Contact Us page.
 */
export default function CtaBanner({
  title = "Need a fire safety solution? Let’s talk.",
  description = "Tell us about your site and our engineers will recommend the right system — no obligation, no pushy sales.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-red to-brand-orange px-6 py-12 shadow-glow sm:px-12 sm:py-16">
        {/* Decorative rings */}
        <svg
          className="pointer-events-none absolute -top-10 -right-10 size-56 text-white/15"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" strokeDasharray="12 9" />
          <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl leading-tight font-bold text-white sm:text-3xl lg:text-[2.25rem]">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Magnetic>
              <Link
                href="/contact"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-navy shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Request a Quote
              </Link>
            </Magnetic>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border-2 border-white/70 px-5 py-3 text-sm font-bold text-white">
              <Phone className="size-4 shrink-0" aria-hidden="true" />
              <a href={site.phones[0].href} className="transition hover:text-white/80 hover:underline">
                {site.phones[0].display}
              </a>
              <span className="text-white/50" aria-hidden="true">/</span>
              <a href={site.phones[1].href} className="transition hover:text-white/80 hover:underline">
                {site.phones[1].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
