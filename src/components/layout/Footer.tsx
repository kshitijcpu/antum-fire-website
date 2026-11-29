"use client";

import Image from "next/image";
import Link from "next/link";

import { footerQuickLinks, footerServices, site } from "@/config/site";
import SocialIcons from "@/components/ui/SocialIcons";
import NewsletterForm from "./NewsletterForm";
import BackToTop from "./BackToTop";

/* Evaluated once at module load — stable during prerender (no `new Date()` in render) */
const YEAR = new Date().getFullYear();

/**
 * Global footer — navy surface, 4 columns, gradient top rule,
 * socials, newsletter strip, copyright bar + back-to-top.
 */
export default function Footer() {
  const headingClass =
    "mb-5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange";

  return (
    <footer id="site-footer" className="relative overflow-hidden bg-navy text-white">
      {/* Brand gradient top rule */}
      <span className="gradient-line absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />

      {/* Decorative gear/flame watermark */}
      <Image
        src="/logo/antum-logo-mark-light.png"
        alt=""
        aria-hidden="true"
        width={1091}
        height={1726}
        className="pointer-events-none absolute -right-16 top-10 w-72 opacity-[0.05] select-none"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* ── 1. Brand blurb ─────────────────────────────── */}
          <div>
            <Image
              src="/logo/antum-logo-light.png"
              alt={`${site.name} logo`}
              width={4420}
              height={1726}
              className="h-12 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              {site.description}
            </p>
            <div className="mt-6">
              <SocialIcons className="text-white/70" itemClassName="hover:text-brand-orange hover:border-brand-orange/60" />
            </div>
          </div>

          {/* ── 2. Quick links ─────────────────────────────── */}
          <nav aria-label="Footer quick links">
            <h2 className={headingClass}>Quick Links</h2>
            <ul className="space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-brand-orange"
                  >
                    <span className="h-px w-0 bg-brand-orange transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── 3. Services ────────────────────────────────── */}
          <nav aria-label="Footer services">
            <h2 className={headingClass}>Services</h2>
            <ul className="space-y-2.5">
              {footerServices.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-brand-orange"
                  >
                    <span className="h-px w-0 bg-brand-orange transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── 4. Contact info ────────────────────────────── */}
          <div>
            <h2 className={headingClass}>Contact</h2>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <span className="mt-0.5 size-8 shrink-0 rounded-lg bg-white/5 text-brand-orange flex items-center justify-center" aria-hidden="true">
                  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.828 0l-4.243-4.243a2 2 0 0 1 0-2.828l4.243-4.243M15 6l3.757-3.757a2 2 0 0 1 2.828 0l.414.414a2 2 0 0 1 0 2.828L18.243 9.243M9 18H5a2 2 0 0 1-2-2v-4" /></svg>
                </span>
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 size-8 shrink-0 rounded-lg bg-white/5 text-brand-orange flex items-center justify-center" aria-hidden="true">
                  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </span>
                <a href={site.phoneHref} className="transition-colors hover:text-brand-orange">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 size-8 shrink-0 rounded-lg bg-white/5 text-brand-orange flex items-center justify-center" aria-hidden="true">
                  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" /></svg>
                </span>
                <a href={site.emailHref} className="transition-colors hover:text-brand-orange">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 size-8 shrink-0 rounded-lg bg-white/5 text-brand-orange flex items-center justify-center" aria-hidden="true">
                  <svg className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" d="M12 7v5l3 2" /></svg>
                </span>
                <span>{site.hours}</span>
              </li>
            </ul>

            {/* Map link */}
            <a
              href={site.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange transition hover:gap-2.5"
            >
              View on Google Maps →
            </a>

            {/* Quote CTA inside footer */}
            <Link
              href="/contact"
              className="btn-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold sm:w-auto"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* ── Newsletter strip ────────────────────────────── */}
        <div className="mt-14 grid items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-white sm:text-xl">
              Fire-safety insights, straight to your inbox
            </h2>
            <p className="mt-1.5 text-sm text-white/60">
              Compliance updates, maintenance tips and industry news. No spam, unsubscribe anytime.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* ── Copyright bar ────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-white/55 sm:px-6 md:flex-row lg:px-8">
          <div className="text-center md:text-left">
            <p>© {YEAR} {site.name}. All rights reserved.</p>
            <p className="mt-1 text-white/45">
              Website created by{" "}
              <span className="font-medium text-white/75">Kshitij Tale</span> ·{" "}
              <a
                href="mailto:talekshitij@gmail.com"
                className="transition-colors hover:text-brand-orange"
              >
                talekshitij@gmail.com
              </a>
            </p>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-brand-orange">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-brand-orange">
              Terms &amp; Conditions
            </Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
