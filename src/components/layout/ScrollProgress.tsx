"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Slim brand-gradient reading progress bar pinned to the
 * very top of the viewport (above the sticky header).
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  // Spring smoothing so the bar glides instead of snapping
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="gradient-line fixed inset-x-0 top-0 z-[100] h-[3px] origin-left"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
}
