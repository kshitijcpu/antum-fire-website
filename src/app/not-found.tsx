import Link from "next/link";

import { site } from "@/config/site";
import ExtinguishedFlame from "@/components/ui/ExtinguishedFlame";

export const metadata = {
  title: "Page Not Found (404)",
  description: "The page you're looking for doesn't exist.",
  robots: { index: false },
};

/** Custom 404 — playful extinguished-flame animation. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-white px-4 py-20">
      {/* Soft background blobs */}
      <span className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-brand-red/8 blur-3xl" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-brand-orange/10 blur-3xl" aria-hidden="true" />

      <div className="relative max-w-lg text-center">
        {/* Animated extinguished flame */}
        <ExtinguishedFlame />

        <p className="mt-6 font-heading text-7xl leading-none font-bold text-gradient-brand sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-navy sm:text-3xl">
          Well… that fire is out.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          The page you&rsquo;re looking for doesn&rsquo;t exist — maybe it was moved, or the link
          is older than our sprinkler heads. Let&rsquo;s get you back to safety.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="btn-gradient btn-shine rounded-full px-8 py-4 text-sm font-semibold shadow-sm"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-full border-2 border-navy px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            Contact us
          </Link>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted">
          {[
            ["Services", "/services"],
            ["Products", "/products"],
            ["Projects", "/projects"],
            ["Blog", "/blog"],
            ["Careers", "/careers"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-brand-red">
              {label}
            </Link>
          ))}
          <span className="text-muted/60">{site.shortName} · {site.tagline}</span>
        </nav>
      </div>
    </section>
  );
}
