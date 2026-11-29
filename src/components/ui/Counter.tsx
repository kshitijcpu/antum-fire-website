"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Animated count-up number.
 * Starts when scrolled into view; respects reduced motion.
 *
 *   <Counter to={1200} suffix="+" />
 */
export default function Counter({
  to,
  duration = 1.8,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  });

  /* Kick off the count when scrolled into view (external motion value) */
  useEffect(() => {
    if (inView) motionValue.set(to);
  }, [inView, to, motionValue]);

  /* Subscribe to the spring (or jump straight to the value for reduced motion) */
  useEffect(() => {
    if (reduce) {
      const t = setTimeout(() => setDisplay(to), 0);
      return () => clearTimeout(t);
    }
    const unsubscribe = spring.on("change", (v) => setDisplay(v));
    return unsubscribe;
  }, [spring, to, reduce]);

  const formatted = display.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
