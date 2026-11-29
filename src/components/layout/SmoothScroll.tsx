"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth-scrolling wrapper.
 * Disabled automatically for users who prefer reduced motion.
 * Framer Motion's useScroll keeps working because Lenis drives
 * the real window scroll position (and fires native scroll events).
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.11, // gentle easing — stays subtle at 60fps
      smoothWheel: true,
      syncTouch: false, // keep native touch scrolling on mobile
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    // Expose for debugging / scroll-to helpers if needed
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}
