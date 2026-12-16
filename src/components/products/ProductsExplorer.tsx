"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Search,
  X,
} from "lucide-react";

import {
  productCategories,
  products,
  type Product,
} from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientCard from "@/components/ui/GradientCard";
import Lightbox from "@/components/ui/Lightbox";

/* ── Product visual (single photo, auto-scrolling gallery, or icon tile) ── */
function ProductVisual({ product, large = false }: { product: Product; large?: boolean }) {
  const Icon = product.icon;
  const reduce = useReducedMotion();
  const slides = product.images?.length ? product.images : product.image ? [product.image] : [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused || reduce) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [slides.length, paused, reduce]);

  if (slides.length > 0) {
    const activeSrc = slides[index % slides.length];
    return (
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`relative overflow-hidden border border-line/60 bg-white ${large ? "h-72 rounded-2xl" : "h-48 rounded-xl"}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSrc}
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={activeSrc}
              alt={slides.length > 1 ? `${product.name} — view ${index + 1} of ${slides.length}` : product.name}
              fill
              sizes={large ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
            />
          </motion.div>
        </AnimatePresence>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIndex((prev) => (prev - 1 + slides.length) % slides.length);
              }}
              aria-label={`Previous ${product.name} image`}
              className={`absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full border border-line bg-white/90 p-1 text-navy shadow-sm transition hover:border-brand-orange hover:text-brand-red ${large ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIndex((prev) => (prev + 1) % slides.length);
              }}
              aria-label={`Next ${product.name} image`}
              className={`absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full border border-line bg-white/90 p-1 text-navy shadow-sm transition hover:border-brand-orange hover:text-brand-red ${large ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
            >
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center gap-1.5">
              {slides.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  aria-label={`Show ${product.name} image ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-5 bg-brand-red" : "w-1.5 bg-navy/25 hover:bg-navy/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  }
  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-gradient-to-br from-offwhite to-white ${large ? "h-72 rounded-2xl" : "h-48 rounded-xl"}`}
    >
      <span className="absolute size-40 rounded-full border border-line" aria-hidden="true" />
      <span className="absolute size-28 rounded-full border border-brand-red/15" aria-hidden="true" />
      <Icon
        className={`relative text-navy transition-transform duration-300 group-hover:scale-110 ${large ? "size-20" : "size-14"}`}
        strokeWidth={1.3}
        aria-hidden="true"
      />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════ */
export default function ProductsExplorer() {
  const [activeCat, setActiveCat] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState<Product | null>(null);
  const reduce = useReducedMotion();

  const tabs = ["All", ...productCategories];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const cat = activeCat === "All" || p.category === activeCat;
      const search =
        !q || p.name.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return cat && search;
    });
  }, [activeCat, query]);

  const related = detail
    ? products.filter((p) => p.category === detail.category && p.slug !== detail.slug).slice(0, 3)
    : [];

  return (
    <>
      {/* ── Search + category pills ───────────────────────── */}
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-white/85 px-4 py-3 backdrop-blur-md sm:top-[72px] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 lg:flex-row lg:items-center">
          {/* Search */}
          <label className="relative block w-full lg:max-w-xs">
            <span className="sr-only">Search products</span>
            <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search equipment…"
              className="w-full rounded-full border border-line bg-white py-2.5 pr-4 pl-11 text-sm text-navy placeholder:text-muted/60 transition focus:border-brand-orange focus:outline-none focus:ring-4 focus:ring-brand-orange/10"
            />
          </label>

          {/* Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-1 lg:pb-0 [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Product categories">
            {tabs.map((cat) => {
              const isActive = cat === activeCat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  className={`relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                    isActive ? "text-white" : "text-muted hover:bg-offwhite hover:text-navy"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="product-pill"
                      className="gradient-line absolute inset-0 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────────── */}
      <section className="py-12 sm:py-16" aria-label="Product catalogue">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our products"
              title="Fire equipment we supply & install"
              description={`Showing ${filtered.length} of ${products.length} products — every item quoted individually on request.`}
            />
          </Reveal>

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GradientCard>
                    <div className="flex h-full flex-col">
                      <ProductVisual product={product} />
                      <span className="mt-4 self-start rounded-full border border-line bg-offwhite px-2.5 py-1 text-[0.65rem] font-bold text-muted uppercase">
                        {product.category}
                      </span>
                      <h3 className="mt-2.5 font-heading text-[0.95rem] leading-snug font-bold text-navy transition-colors group-hover:text-brand-red">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">{product.spec}</p>

                      <div className="mt-4 flex items-center gap-3">
                        <Link
                          href="/contact"
                          className="btn-gradient flex-1 rounded-full px-4 py-2.5 text-center text-xs font-semibold"
                        >
                          Request a Quote
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDetail(product)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-navy transition-colors hover:text-brand-red"
                        >
                          View Details <ArrowRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </GradientCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-12 max-w-md rounded-2xl border border-dashed border-line bg-offwhite p-10 text-center"
            >
              <FileText className="mx-auto mb-3 size-8 text-muted/60" aria-hidden="true" />
              <p className="font-heading text-base font-bold text-navy">No products match</p>
              <p className="mt-1 text-sm text-muted">
                Can&apos;t find what you need? Tell us the spec — we supply far more than we list.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCat("All");
                  }}
                  className="rounded-full border-2 border-navy px-5 py-2 text-xs font-semibold text-navy transition hover:bg-navy hover:text-white"
                >
                  Reset filters
                </button>
                <Link href="/contact" className="btn-gradient rounded-full px-5 py-2 text-xs font-semibold">
                  Request a Quote
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Product detail modal ─────────────────────────── */}
      <Lightbox open={!!detail} onClose={() => setDetail(null)} label={detail?.name ?? "Product details"}>
        {detail && (
          <div className="grid lg:grid-cols-[1.1fr_.9fr]">
            {/* Visual */}
            <div className="bg-offwhite p-6 sm:p-8">
              <ProductVisual key={detail.slug} product={detail} large />

              <div className="mt-4 rounded-2xl border border-line bg-white p-4">
                <p className="text-xs font-bold tracking-wide text-navy uppercase">Certifications</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {detail.certs.map((c) => (
                    <span key={c} className="rounded-full bg-navy px-3 py-1 text-[0.65rem] font-semibold text-white">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="relative p-6 sm:p-8">
              <span className="gradient-line absolute inset-x-0 top-0 h-1" aria-hidden="true" />
              <p className="text-[0.65rem] font-bold tracking-wide text-brand-red uppercase">
                {detail.category}
              </p>
              <h2 className="mt-1.5 font-heading text-xl leading-snug font-bold text-navy">
                {detail.name}
              </h2>
              <p className="mt-2 text-sm text-muted">{detail.spec}</p>

              {/* Features */}
              <ul className="mt-5 space-y-2">
                {detail.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-navy">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Specs table */}
              <table className="mt-5 w-full overflow-hidden rounded-xl border border-line text-sm">
                <tbody>
                  {detail.specs.map((row, i) => (
                    <tr key={row.k} className={i % 2 ? "bg-offwhite" : "bg-white"}>
                      <th scope="row" className="w-2/5 border-r border-line px-3 py-2 text-left font-semibold text-navy">
                        {row.k}
                      </th>
                      <td className="px-3 py-2 text-muted">{row.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Request quote CTA linking to Contact Us */}
              <div className="mt-6">
                <Link
                  href="/contact"
                  onClick={() => setDetail(null)}
                  className="btn-gradient flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  Request a Quote
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="mt-6 border-t border-line pt-5">
                  <p className="mb-3 text-xs font-bold tracking-wide text-navy uppercase">Related products</p>
                  <div className="space-y-2">
                    {related.map((r) => (
                      <button
                        key={r.slug}
                        type="button"
                        onClick={() => setDetail(r)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-left text-xs font-medium text-navy transition hover:border-brand-orange/50 hover:text-brand-red"
                      >
                        {r.name}
                        <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Close affordance for screen readers */}
            <button
              type="button"
              onClick={() => setDetail(null)}
              aria-label="Close product details"
              className="sr-only"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
      </Lightbox>
    </>
  );
}
