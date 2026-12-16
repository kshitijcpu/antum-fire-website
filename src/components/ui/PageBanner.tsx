"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

/**
 * Shared inner-page header banner:
 * navy surface with the enhanced ANTUM fire pump room background image,
 * readability gradient overlay, breadcrumb trail, and subtle parallax glow.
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
      {/* Enhanced background image */}
      <Image
        src="/images/page-banner-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center select-none"
        aria-hidden="true"
      />

      {/* Readability gradient overlay: keeps left-aligned text crisp while showcasing the right-side pump room */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/60 to-navy/25"
        aria-hidden="true"
      />

      {/* Soft gradient blobs (parallax drift) */}
      <motion.span
        style={{ y: blobY }}
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-red/25 blur-3xl"
        aria-hidden="true"
      />
      <motion.span
        style={{ y: blobY }}
        className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-brand-orange/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70 sm:text-sm">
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
        <h1 className="max-w-3xl font-heading text-3xl leading-[1.12] font-bold text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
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
