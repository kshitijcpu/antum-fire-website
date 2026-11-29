"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Award, ChevronDown, Clock, ShieldCheck } from "lucide-react";

import Magnetic from "@/components/ui/Magnetic";

const HEADLINE = ["Protecting", "Industries.", "Securing", "Lives."];

const chips = [
  { icon: ShieldCheck, label: "NOC Assistance" },
  { icon: Clock, label: "Scheduled AMC" },
  { icon: Award, label: "Certified Engineers" },
];

/**
 * HOME · 1 — Full-viewport hero:
 * soft gradient blobs + faint flame/gear pattern, word-reveal H1,
 * dual CTAs, trust chips, layered parallax visual with glow,
 * animated scroll-down indicator.
 */
export default function Hero() {
  const reduce = useReducedMotion();

  /* Parallax: image drifts slower than the page */
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 60]);
  const glowY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -30]);

  const scrollToStats = () => {
    document.getElementById("stats")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* ── Decorative background ─────────────────────────── */}
      <span
        className="blob-morph pointer-events-none absolute -top-32 -left-24 size-[28rem] bg-brand-red/10 blur-3xl"
        aria-hidden="true"
      />
      <span
        className="blob-morph pointer-events-none absolute top-1/3 -right-32 size-[30rem] bg-brand-orange/12 blur-3xl [animation-delay:-6s]"
        aria-hidden="true"
      />
      {/* Faint flame + gear line pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="hero-motif" width="160" height="160" patternUnits="userSpaceOnUse">
            <circle cx="80" cy="80" r="46" stroke="#14214D" strokeWidth="1.5" strokeDasharray="10 8" />
            <path
              d="M80 52c9 13 14 22 14 31a14 14 0 1 1-28 0c0-9 5-18 14-31z"
              fill="#D12122"
            />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#hero-motif)" />
      </svg>

      <div className="relative mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-12 px-4 pt-14 pb-24 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-8 lg:pb-28">
        {/* ── Left: copy ──────────────────────────────────── */}
        <div>
          {/* Eyebrow — CSS entrance (paints before hydration) */}
          <p
            style={{ animationDelay: "0.05s" }}
            className="hero-in mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-brand-red uppercase shadow-sm"
          >
            <span className="gradient-line h-[3px] w-5 rounded-full" aria-hidden="true" />
            Fire Safety Experts
          </p>

          {/* H1 — word-by-word reveal (CSS-staggered) */}
          <h1 className="font-heading text-[2.5rem] leading-[1.06] font-bold tracking-tight text-navy sm:text-6xl lg:text-[4.25rem]">
            {HEADLINE.map((word, i) => (
              <span
                key={word}
                style={{ animationDelay: `${0.12 + i * 0.08}s` }}
                className={`hero-in inline-block ${i > 1 ? "relative" : ""} ${
                  i < HEADLINE.length - 1 ? "mr-[0.28em]" : ""
                }`}
              >
                {word}
                {/* Gradient underline under "Securing Lives." */}
                {i >= 2 && i === HEADLINE.length - 1 && (
                  <span
                    className="gradient-line hero-line absolute -bottom-1 left-0 h-[6px] w-full rounded-full sm:h-2"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </h1>

          {/* Sub-headline (2 lines) */}
          <p
            style={{ animationDelay: "0.4s" }}
            className="hero-in mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            We design, install, test and maintain fire fighting and fire protection systems
            for factories, warehouses, power plants and beyond —
            <br className="hidden sm:block" /> engineered to code, proven by testing, and backed by scheduled maintenance.
          </p>

          {/* CTAs */}
          <div
            style={{ animationDelay: "0.5s" }}
            className="hero-in mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link
                href="/contact"
                className="btn-gradient btn-shine inline-block rounded-full px-8 py-4 text-sm font-semibold shadow-sm"
              >
                Request a Quote
              </Link>
            </Magnetic>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-navy hover:text-white"
            >
              Explore Services
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          {/* Trust chips */}
          <ul
            style={{ animationDelay: "0.6s" }}
            className="hero-in mt-10 flex flex-wrap gap-3"
          >
            {chips.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-brand-red/30 sm:text-sm"
              >
                <Icon className="size-4 text-brand-orange" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: layered visual ───────────────────────── */}
        <div
          style={{ animationDelay: "0.2s" }}
          className="hero-pop relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          {/* Flame-coloured glow behind the image */}
          <motion.span
            style={{ y: glowY }}
            className="flame-flicker absolute top-6 left-1/2 -z-10 h-[85%] w-[85%] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-red/45 to-brand-orange/40 blur-3xl"
            aria-hidden="true"
          />

          {/* Main image with parallax */}
          <motion.figure style={{ y: imgY }} className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-3xl border border-line shadow-soft sm:aspect-[4/3]">
              <Image
                src="/images/hero-industrial.jpg"
                alt="Industrial plant protected by ANTUM fire protection systems"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 44vw"
                className="object-cover"
              />
              {/* Brand tint at the bottom edge */}
              <span
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/45 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating stat card — bottom left */}
            <div className="float-slow absolute -bottom-6 -left-3 rounded-2xl border border-line bg-white px-5 py-4 shadow-soft sm:-left-8">
              <p className="font-heading text-2xl font-bold text-navy">
                850<span className="text-brand-red">+</span>
              </p>
              <p className="text-xs font-medium text-muted">Projects commissioned</p>
            </div>

            {/* Floating badge — top right */}
            <div
              className="float-slower absolute -top-5 -right-2 flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 shadow-soft sm:-right-6"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red to-brand-orange text-white">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-navy">NOC &amp; Compliance</p>
                <p className="text-[0.65rem] text-muted">Handled end-to-end</p>
              </div>
            </div>
          </motion.figure>
        </div>
      </div>

      {/* ── Scroll-down indicator ─────────────────────────── */}
      <button
        type="button"
        onClick={scrollToStats}
        aria-label="Scroll to next section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-muted transition-colors hover:text-brand-red lg:flex"
      >
        <span className="text-[0.6rem] font-semibold tracking-[0.25em] uppercase">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1">
          <motion.span
            animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="gradient-line h-1.5 w-1.5 rounded-full"
          />
        </span>
        <ChevronDown className="size-3.5 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
