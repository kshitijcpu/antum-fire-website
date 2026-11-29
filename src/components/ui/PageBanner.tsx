"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

/**
 * Shared inner-page header banner:
 * navy surface, soft red/orange gradient blobs, breadcrumb trail,
 * and a gentle parallax drift on the decorative glow.
 */
export default function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb, // e.g. "About Us" — Home is always the root link
  actions, // optional CTA row (e.g. quote button + phone)
}: {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb: string;
  actions?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const blobY = useTransform(scrollYProgress, [0, 0.25], [0, reduce ? 0 : 60]);

  return (
    <section className="relative overflow-hidden bg-navy">
      {/* Soft gradient blobs (parallax drift) */}
      <motion.span
        style={{ y: blobY }}
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-red/30 blur-3xl"
        aria-hidden="true"
      />
      <motion.span
        style={{ y: blobY }}
        className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-brand-orange/25 blur-3xl"
        aria-hidden="true"
      />
      {/* Thin flame-gear motif line */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        aria-hidden="true"
        viewBox="0 0 1200 300"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
      >
        <circle cx="980" cy="150" r="120" stroke="#EF7C00" strokeWidth="2" strokeDasharray="14 10" />
        <circle cx="980" cy="150" r="84" stroke="#D12122" strokeWidth="2" />
        <path d="M980 70c18 26 28 44 28 62a28 28 0 1 1-56 0c0-18 10-36 28-62z" fill="#EF7C00" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60 sm:text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-orange"
              >
                <Home className="size-3.5" aria-hidden="true" />
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" />
            </li>
            <li className="text-brand-orange" aria-current="page">
              {breadcrumb}
            </li>
          </ol>
        </nav>

        <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-brand-orange uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-heading text-3xl leading-[1.12] font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        )}
        {actions && <div className="mt-7 flex flex-wrap items-center gap-4">{actions}</div>}
      </div>

      {/* Bottom accent */}
      <span className="gradient-line absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />
    </section>
  );
}
