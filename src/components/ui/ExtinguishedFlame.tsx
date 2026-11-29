"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * 404 mascot — a little flame that fizzles out (and a wisps of
 * smoke curl upward). Looping, subtle, reduced-motion aware.
 */
export default function ExtinguishedFlame() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto h-40 w-40" aria-hidden="true">
      {/* Heat glow — fades in and out like a dying ember */}
      <motion.span
        className="absolute bottom-2 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-t from-brand-red/40 to-brand-orange/30 blur-2xl"
        animate={reduce ? undefined : { opacity: [0.7, 0.25, 0.55, 0.2], scale: [1, 0.85, 0.95, 0.8] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Smoke wisps */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute bottom-24 h-10 w-1.5 rounded-full bg-muted/30"
          style={{ left: `${44 + i * 9}%` }}
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -34],
                  x: [0, i % 2 ? 10 : -8],
                  opacity: [0, 0.5, 0],
                }
          }
          transition={{
            duration: 2.6,
            repeat: Infinity,
            delay: i * 0.55,
            ease: "easeOut",
          }}
        />
      ))}

      {/* The flame — keeps re-igniting then snuffing out */}
      <svg
        viewBox="0 0 120 140"
        className="absolute bottom-0 left-1/2 h-36 w-auto -translate-x-1/2"
        fill="none"
      >
        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          animate={reduce ? undefined : { scaleY: [1, 0.82, 0.94, 0.75, 1], scaleX: [1, 1.05, 0.97, 1.06, 1], opacity: [1, 0.75, 0.92, 0.6, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer flame */}
          <path
            d="M60 8c16 24 26 42 26 58a26 26 0 1 1-52 0c0-16 10-34 26-58z"
            fill="url(#flame-grad)"
          />
          {/* Inner flame */}
          <path
            d="M60 44c9 13 14 23 14 32a14 14 0 1 1-28 0c0-9 5-19 14-32z"
            fill="#EF7C00"
            opacity="0.95"
          />
          {/* “X” eyes — it's out cold */}
          <g stroke="#14214D" strokeWidth="3.5" strokeLinecap="round">
            <motion.path
              d="M48 84l8 8M56 84l-8 8"
              animate={reduce ? undefined : { opacity: [0, 0, 1, 1, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.45, 0.6, 0.9, 1] }}
            />
            <motion.path
              d="M64 84l8 8M72 84l-8 8"
              animate={reduce ? undefined : { opacity: [0, 0, 1, 1, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.45, 0.6, 0.9, 1] }}
            />
          </g>
        </motion.g>

        {/* Small base */}
        <rect x="42" y="126" width="36" height="8" rx="4" fill="#14214D" />

        <defs>
          <linearGradient id="flame-grad" x1="60" y1="8" x2="60" y2="92" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EF7C00" />
            <stop offset="1" stopColor="#D12122" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
