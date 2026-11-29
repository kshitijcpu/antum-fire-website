"use client";

import { useEffect } from "react";

/**
 * Root-level error boundary (fallback if the root layout itself encounters an error).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[antum:global-error]", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-white px-4 font-sans text-[#14214d]">
        <div className="max-w-md rounded-2xl border border-[#e6e8ee] bg-[#f8f9fb] p-8 text-center">
          <h1 className="text-xl font-bold">Unable to display this page</h1>
          <p className="mt-2 text-sm text-[#5b6478]">
            Please reload the page or try again in a moment.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-full bg-[#d12122] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Reload
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- root layout fallback cannot rely on Next router context */}
            <a
              href="/"
              className="rounded-full border-2 border-[#14214d] px-6 py-2 text-sm font-semibold text-[#14214d]"
            >
              Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
