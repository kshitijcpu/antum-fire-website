"use client";

import { useEffect } from "react";

import { site } from "@/config/site";

const KEY = "antum-preloaded";

/**
 * Branded preloader — the flame emblem appears with a gradient
 * draw-on sweep, then the overlay lifts away.
 *
 * Timing is driven entirely by CSS (see `.preloader-overlay` in
 * globals.css) so the overlay lifts at a fixed time from first
 * paint — it never waits on hydration. A tiny inline script in the
 * root layout adds `html.preloaded` when this session already saw
 * the preloader, hiding it before paint; we set the flag here for
 * the *next* load. Reduced-motion users get it via CSS too.
 */
export default function Preloader() {
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage unavailable — preloader just shows again next load */
    }
  }, []);

  return (
    <div className="preloader-overlay" aria-hidden="true">
      <div className="preloader-emblem flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny transient asset, unoptimized on purpose */}
        <img
          src="/logo/antum-logo-mark-light-sm.png"
          alt=""
          width={76}
          height={120}
          className="w-16 sm:w-20"
        />
        {/* Gradient “drawing” sweep under the mark */}
        <span className="relative mt-5 block h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
          <span className="preloader-bar gradient-line absolute inset-y-0 left-0 rounded-full" />
        </span>
        <span className="mt-3 text-[0.65rem] font-semibold tracking-[0.35em] text-white/50 uppercase">
          {site.name}
        </span>
        <span className="mt-1.5 text-[0.6rem] font-medium tracking-[0.22em] text-brand-orange/85 uppercase">
          {site.tagline}
        </span>
      </div>
    </div>
  );
}
