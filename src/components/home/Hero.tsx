"use client";

import { useEffect, useRef } from "react";

import { site } from "@/config/site";

/**
 * HOME · 1 — Full-bleed hero video banner (`1536×592`, muted loop) with crisp
 * enhanced poster fallback, followed by the company slogan strip.
 */
export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = true;
    el.volume = 0;
  }, []);

  return (
    <section aria-label="ANTUM Fire Solutions hero banner" className="relative bg-white">
      <h1 className="sr-only">
        {site.name} — {site.tagline}
      </h1>

      <div className="relative mx-auto aspect-[1536/592] w-full overflow-hidden bg-white">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero-bg.jpg"
          aria-label="ANTUM Fire Solutions — Complete Fire & Safety Solutions: Protecting Lives. Preserving Futures. Featuring fire hose reels, hydrant valves, fire extinguishers, fire alarm control panel, smoke detectors, exit signage, and fire pump systems"
          className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.06] select-none"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Company slogan strip */}
      <div className="border-t border-line bg-offwhite py-3 text-center">
        <p className="font-heading text-xs font-bold tracking-[0.22em] uppercase sm:text-sm">
          <span className="text-gradient-brand">{site.tagline}</span>
        </p>
      </div>
    </section>
  );
}
