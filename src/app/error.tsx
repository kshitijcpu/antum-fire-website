"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, ShieldAlert } from "lucide-react";

/**
 * Route-level error boundary so unexpected client/runtime errors
 * recover gracefully instead of crashing the page.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[antum:route-error]", error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-white px-4 py-20">
      <div className="max-w-md rounded-2xl border border-line bg-offwhite p-8 text-center shadow-card">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-brand-red/10 text-brand-red">
          <ShieldAlert className="size-7" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-2xl font-bold text-navy">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          An unexpected error occurred while loading this view. Please try again or return to the home page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className="rounded-full border-2 border-navy px-6 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
