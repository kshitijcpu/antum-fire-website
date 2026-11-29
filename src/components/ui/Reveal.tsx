"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * ─────────────────────────────────────────────────────────────
 *  Scroll-reveal primitive (fade-up with optional stagger)
 *  Wrap any element/section; it animates in the first time it
 *  enters the viewport. Reduced-motion users get static content.
 *
 *    <Reveal delay={0.1}>…</Reveal>
 *    <RevealGroup>{cards.map(…)}</RevealGroup>  // staggered children
 * ─────────────────────────────────────────────────────────────
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.6,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container: direct children with `data-reveal-item`
 * (or plain motion children you pass through variants) cascade in.
 * Each direct child fades up with an incremental delay. Items start visible
 * so a missed viewport event can never leave an entire group hidden.
 */
export function RevealGroup({
  children,
  className = "",
  stagger = 0.09,
  y = 28,
  itemClassName = "",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  /** Applied to each per-child wrapper — use it when the children need to be
      (grid/flex) *items* whose sizing classes (w/shrink/aspect…) must sit on
      the wrapper, not on the inner element. */
  itemClassName?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {/* Wrap each child so variants propagate without altering markup */}
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div
              key={i}
              className={itemClassName}
              variants={{
                hidden: { opacity: 0, y },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
              }}
            >
              {child}
            </motion.div>
          ))
        : (
            <motion.div
              className={itemClassName}
              variants={{
                hidden: { opacity: 0, y },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
              }}
            >
              {children}
            </motion.div>
          )}
    </motion.div>
  );
}
