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
  label = site.phone,
  outline = false,
  className = "",
}: {
  label?: string;
  outline?: boolean;
  className?: string;
}) {
  return (
    <a
      href={site.phoneHref}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
        outline
          ? "border-2 border-white/70 text-white hover:bg-white/10"
          : "border-2 border-navy text-navy hover:bg-navy hover:text-white"
      } ${className}`}
    >
      <Phone className="size-4" aria-hidden="true" />
      {label}
    </a>
  );
}
