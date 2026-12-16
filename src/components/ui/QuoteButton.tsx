import Link from "next/link";
import { Phone } from "lucide-react";

import { site } from "@/config/site";

/**
 * Request-a-quote pill that links directly to the Contact Us page.
 */
export default function QuoteButton({
  label = "Request a Quote",
  variant = "gradient",
  className = "",
}: {
  label?: string;
  variant?: "gradient" | "white";
  className?: string;
}) {
  if (variant === "white") {
    return (
      <Link
        href="/contact"
        className={`btn-shine inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl ${className}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <Link
      href="/contact"
      className={`btn-gradient btn-shine inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-sm ${className}`}
    >
      {label}
    </Link>
  );
}

/** Click-to-call pill (shared by heroes & sidebars). */
export function CallButton({
  label,
  outline = false,
  className = "",
}: {
  label?: string;
  outline?: boolean;
  className?: string;
}) {
  const tone = outline
    ? "border-2 border-white/70 text-white"
    : "border-2 border-navy text-navy";

  if (label) {
    return (
      <a
        href={site.phoneHref}
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${tone} ${
          outline ? "hover:bg-white/10" : "hover:bg-navy hover:text-white"
        } ${className}`}
      >
        <Phone className="size-4 shrink-0" aria-hidden="true" />
        {label}
      </a>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${tone} ${className}`}
    >
      <Phone className="size-4 shrink-0" aria-hidden="true" />
      <a
        href={site.phones[0].href}
        className={`transition hover:underline ${outline ? "hover:text-white/80" : "hover:text-brand-red"}`}
      >
        {site.phones[0].display}
      </a>
      <span className={outline ? "text-white/50" : "text-muted/50"} aria-hidden="true">
        /
      </span>
      <a
        href={site.phones[1].href}
        className={`transition hover:underline ${outline ? "hover:text-white/80" : "hover:text-brand-red"}`}
      >
        {site.phones[1].display}
      </a>
    </div>
  );
}
