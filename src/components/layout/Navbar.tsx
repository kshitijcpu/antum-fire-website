"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, Phone, X } from "lucide-react";

import { navLinks, site } from "@/config/site";
import SocialIcons from "@/components/ui/SocialIcons";

/**
 * ─────────────────────────────────────────────────────────────
 *  Navbar
 *  • Locked sticky glass bar with a thin brand-gradient bottom line
 *  • Animated gradient underline + active-link highlight
 *  • Gradient “Request a Quote” CTA (/contact) + click-to-call number
 *  • Mobile: slide-in drawer with staggered links
 * ─────────────────────────────────────────────────────────────
 */
export default function Navbar({ scrolled }: { scrolled: boolean }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  /* Portal target only exists after hydration (timer keeps React happy) */
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  /* Close the drawer when the route changes (state adjusted during render) */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      className={`relative border-b border-line/80 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "glass shadow-[0_4px_24px_-14px_rgba(20,33,77,0.35)]"
          : "bg-white"
      }`}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* ── Logo ─────────────────────────────────────────── */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={`${site.name} — home`}
        >
          <Image
            src="/logo/antum-logo-horizontal.png"
            alt={`${site.name} logo`}
            width={442}
            height={173}
            priority
            fetchPriority="high"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        {/* ── Desktop links ────────────────────────────────── */}
        <ul className="hidden items-center lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative block px-3.5 py-2 text-[0.9375rem] font-medium transition-colors xl:px-4 ${
                    active
                      ? "text-navy"
                      : "text-muted hover:text-navy"
                  }`}
                >
                  {link.label}

                  {/* Hover underline (inactive links) */}
                  {!active && (
                    <span
                      className="gradient-line absolute inset-x-3.5 -bottom-0.5 h-[3px] origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100 focus-visible:scale-x-100"
                      aria-hidden="true"
                    />
                  )}

                  {/* Active underline — animates between links */}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="gradient-line absolute inset-x-3.5 -bottom-0.5 h-[3px] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── Right actions ────────────────────────────────── */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Click-to-call (desktop) */}
          <div className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-navy xl:flex">
            <Phone className="size-4 shrink-0 text-brand-red" aria-hidden="true" />
            <div className="flex flex-col leading-tight">
              {site.phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="transition-colors hover:text-brand-red"
                >
                  {p.display}
                </a>
              ))}
            </div>
          </div>

          {/* Primary CTA */}
          <Link
            href="/contact"
            className="btn-gradient hidden rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm sm:inline-flex sm:items-center sm:gap-2"
          >
            Request a Quote
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative flex size-10 items-center justify-center rounded-xl border border-line text-navy transition-colors hover:border-brand-red/40 hover:text-brand-red lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="absolute"
              >
                {menuOpen ? (
                  <X className="size-5" aria-hidden="true" />
                ) : (
                  <Menu className="size-5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Thin brand-gradient line at the bottom */}
      <span
        className="gradient-line absolute inset-x-0 bottom-0 h-[2px]"
        aria-hidden="true"
      />

      {/* ── Mobile drawer ────────────────────────────────── */}
      {/* Portaled to <body>: this <nav> always carries a transform
          (translate-y-0/-full), which would become the containing
          block for the fixed backdrop/panel and collapse them. */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <>
                {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[60] bg-navy/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-in panel */}
            <motion.aside
              className="fixed inset-y-0 right-0 z-[61] flex w-[88%] max-w-md flex-col bg-navy text-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <Image
                  src="/logo/antum-logo-light.png"
                  alt={`${site.name} logo`}
                  width={442}
                  height={173}
                  className="h-9 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex size-9 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-brand-orange hover:text-brand-orange"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              {/* Staggered links */}
              <motion.ul
                className="flex-1 overflow-y-auto px-5 py-6"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } },
                }}
              >
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, x: 28 },
                        show: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between border-b border-white/5 py-3.5 text-lg font-semibold transition-colors ${
                          active
                            ? "text-brand-orange"
                            : "text-white/90 hover:text-brand-orange"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`h-5 w-[3px] rounded-full transition-colors ${
                              active ? "gradient-line" : "bg-white/20 group-hover:bg-brand-orange"
                            }`}
                            aria-hidden="true"
                          />
                          {link.label}
                        </span>
                        <ChevronRight
                          className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  );
                })}

                {/* Drawer CTA */}
                <motion.li
                  className="mt-7"
                  variants={{
                    hidden: { opacity: 0, x: 28 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
                  }}
                >
                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="btn-gradient block w-full rounded-full px-6 py-3.5 text-center text-sm font-semibold"
                  >
                    Request a Quote
                  </Link>
                </motion.li>
              </motion.ul>

              {/* Drawer footer — contact + socials */}
              <div className="border-t border-white/10 px-5 py-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {site.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-orange"
                    >
                      <Phone className="size-4 text-brand-orange" aria-hidden="true" />
                      {p.display}
                    </a>
                  ))}
                </div>
                <div className="mt-4">
                  <SocialIcons className="text-white/70" itemClassName="hover:text-brand-orange hover:border-brand-orange/50" />
                </div>
              </div>
            </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </nav>
  );
}
