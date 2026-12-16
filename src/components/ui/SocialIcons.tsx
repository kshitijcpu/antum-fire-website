"use client";

import type { ReactElement } from "react";

import { socials, type SocialIcon } from "@/config/site";

/**
 * Inline brand SVGs (lucide v1 no longer ships brand icons).
 * LinkedIn
 */

const paths: Record<SocialIcon, ReactElement> = {
  linkedin: (
    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.06h4.52V23H.24V8.06zM8.34 8.06h4.33v2.04h.06c.6-1.14 2.08-2.34 4.28-2.34 4.57 0 5.42 3.01 5.42 6.92V23h-4.52v-6.57c0-1.57-.03-3.58-2.18-3.58-2.18 0-2.51 1.7-2.51 3.47V23H8.34V8.06z" />
  ),
};

/** Row of social icon buttons used in the footer & mobile drawer. */
export default function SocialIcons({
  className = "",
  itemClassName = "",
}: {
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.icon}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className={`flex size-9 items-center justify-center rounded-lg border border-white/15 transition-all duration-300 hover:-translate-y-0.5 ${itemClassName}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            {paths[s.icon]}
          </svg>
        </a>
      ))}
    </div>
  );
}
