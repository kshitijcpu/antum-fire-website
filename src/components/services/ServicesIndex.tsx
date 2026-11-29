"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";

import { services, serviceTabs } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientCard from "@/components/ui/GradientCard";
import TabsBar from "@/components/ui/TabsBar";
import CtaBanner from "@/components/ui/CtaBanner";

/** SERVICES index — sticky animated category filter + card grid. */
export default function ServicesIndex() {
  const [tab, setTab] = useState<string>("All");
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesTab = tab === "All" || s.category === tab;
      const matchesQuery =
        !q || s.title.toLowerCase().includes(q) || s.short.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [tab, query]);

  return (
    <>
      {/* Sticky filter bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TabsBar tabs={serviceTabs} active={tab} onChange={setTab} label="Service categories" />
      </div>

      <section className="pt-10 pb-4" aria-label="Service list">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="All services"
              title="Every system we design, install and maintain"
              description={`Showing ${filtered.length} of ${services.length} services.`}
            />
          </Reveal>

          {/* Search (handy with filters) */}
          <Reveal delay={0.05} className="mt-8 flex justify-center">
            <label className="relative w-full max-w-md">
              <span className="sr-only">Search services</span>
              <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a service…"
                className="w-full rounded-full border border-line bg-white py-3 pr-4 pl-11 text-sm text-navy placeholder:text-muted/60 transition focus:border-brand-orange focus:outline-none focus:ring-4 focus:ring-brand-orange/10"
              />
            </label>
          </Reveal>

          {/* Grid with animated re-flow */}
          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map(({ slug, title, icon: Icon, short, category }) => (
                <motion.div
                  key={slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GradientCard>
                    <div className="flex h-full flex-col">
                      <div className="mb-5 flex items-start justify-between">
                        <span className="flex size-12 items-center justify-center rounded-xl bg-offwhite text-navy transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white group-hover:shadow-glow">
                          <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-line bg-offwhite px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-muted uppercase">
                          {category}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-navy transition-colors group-hover:text-brand-red">
                        {title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{short}</p>

                      <Link
                        href={`/services/${slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-brand-red"
                        aria-label={`Learn more about ${title}`}
                      >
                        Learn more
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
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
              <Search className="mx-auto mb-3 size-8 text-muted/60" aria-hidden="true" />
              <p className="font-heading text-base font-bold text-navy">No services found</p>
              <p className="mt-1 text-sm text-muted">
                Try another keyword — or tell us what you need and we&apos;ll scope it.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTab("All");
                }}
                className="mt-5 rounded-full border-2 border-navy px-5 py-2 text-xs font-semibold text-navy transition hover:bg-navy hover:text-white"
              >
                Reset filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <div className="pt-14">
        <CtaBanner
          title="Not sure which system you need?"
          description="Share your site requirements — we'll map your risks and recommend exactly what's required, nothing more."
        />
      </div>
    </>
  );
}
