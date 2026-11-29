"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

import { projects } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const filters = {
  Industry: ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
  Service: ["All", ...Array.from(new Set(projects.map((p) => p.service)))],
} as const;

type FilterType = keyof typeof filters;

/** PROJECTS — filterable grid with hover overlay (name/location/system). */
export default function ProjectsGrid() {
  const [type, setType] = useState<FilterType>("Industry");
  const [value, setValue] = useState("All");
  const reduce = useReducedMotion();

  /* Filter by the selected dimension (industry name or service name) */
  const list = useMemo(() => {
    return projects.filter((p) => {
      if (value === "All") return true;
      return type === "Industry" ? p.industry === value : p.service === value;
    });
  }, [type, value]);

  return (
    <section className="py-14 sm:py-18" aria-label="Project portfolio">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects delivered across India"
            description="Filter by industry or the system we installed."
          />
        </Reveal>

        {/* Filter controls */}
        <Reveal delay={0.05} className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {/* Type switch */}
          <div className="flex rounded-full border border-line bg-offwhite p-1" role="tablist" aria-label="Filter type">
            {(Object.keys(filters) as FilterType[]).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={type === t}
                onClick={() => {
                  setType(t);
                  setValue("All");
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  type === t ? "bg-navy text-white shadow-sm" : "text-muted hover:text-navy"
                }`}
              >
                By {t}
              </button>
            ))}
          </div>

          {/* Value pills */}
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label={`${type} filter`}>
            {filters[type].map((opt) => {
              const active = opt === value;
              return (
                <button
                  key={opt}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setValue(opt)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "text-white" : "border border-line bg-white text-muted hover:border-brand-orange/50 hover:text-navy"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-pill"
                      className="gradient-line absolute inset-0 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{opt}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Masonry-ish grid (CSS columns on desktop) */}
        <motion.div layout className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-line shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  {/* Varied heights for a masonry rhythm */}
                  <div className={`relative w-full overflow-hidden ${p.stats[0].value > 1000 ? "aspect-[4/5]" : "aspect-[16/11]"}`}>
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover overlay with project facts */}
                    <span
                      className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy/95 via-navy/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <span className="text-[0.65rem] font-bold tracking-wide text-brand-orange uppercase">
                        {p.service}
                      </span>
                      <span className="mt-1 block font-heading text-base leading-snug font-bold text-white">
                        {p.title}
                      </span>
                      <span className="mt-2 flex items-center gap-1.5 text-xs text-white/75">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {p.location} · {p.systems.join(", ")}
                      </span>
                      <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy">
                        View case study
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </span>
                  </div>

                  {/* Persistent caption */}
                  <div className="bg-white p-4">
                    <p className="text-[0.65rem] font-bold tracking-wide text-brand-red uppercase">
                      {p.industry}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold text-navy">{p.title}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                      <MapPin className="size-3" aria-hidden="true" />
                      {p.location} · {p.year}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {list.length === 0 && (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-dashed border-line bg-offwhite p-10 text-center">
            <p className="font-heading text-base font-bold text-navy">No projects in this filter yet</p>
            <p className="mt-1 text-sm text-muted">Try “All” — or ask us for references in your sector.</p>
            <button
              type="button"
              onClick={() => setValue("All")}
              className="mt-5 rounded-full border-2 border-navy px-5 py-2 text-xs font-semibold text-navy transition hover:bg-navy hover:text-white"
            >
              Show all
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
