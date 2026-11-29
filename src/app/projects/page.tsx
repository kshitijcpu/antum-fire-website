import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

import { industries } from "@/config/data";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Industries & Projects — Sector Solutions & Case Studies",
  description:
    "Explore the industries ANTUM Fire Solutions protects and our delivered projects across manufacturing, warehouses, oil & gas, pharma, power plants, data centres, hospitals and more.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Industries & Projects | ANTUM Fire Solutions",
    description:
      "Sector-specific fire protection solutions and live case studies from industrial and commercial sites across India.",
  },
};

/**
 * MERGED INDUSTRIES & PROJECTS PAGE
 * 1. Filterable project portfolio + case studies
 * 2. Industries served (hazard profile & solutions per sector)
 * 3. Closing CTA banner
 */
export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Industries & Projects"
        title="Industries we protect & proof we deliver"
        description="Every sector burns differently — explore our delivered case studies and how we engineer protection for ten key industries."
        breadcrumb="Industries & Projects"
      />

      {/* ── Project portfolio ─────────────────────────────── */}
      <ProjectsGrid />

      {/* ── Industries we serve ───────────────────────────── */}
      <section
        id="industries"
        className="scroll-mt-24 border-t border-line bg-offwhite py-16 sm:py-20"
        aria-labelledby="industries-list-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              id="industries-list-heading"
              eyebrow="Industries we serve"
              title="We speak your hazard language"
              description="Here's what typically goes wrong in your sector — and how we protect against it."
            />
          </Reveal>

          <div className="mt-14 space-y-16 sm:space-y-20">
            {industries.map((industry, i) => {
              const Icon = industry.icon;
              const flipped = i % 2 === 1;
              return (
                <article
                  key={industry.slug}
                  id={industry.slug}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14 scroll-mt-28"
                >
                  {/* Image (alternating side) */}
                  <Reveal className={flipped ? "lg:order-2" : ""} y={36}>
                    <div className="group relative aspect-[16/11] overflow-hidden rounded-3xl border border-line shadow-soft">
                      <Image
                        src={industry.image}
                        alt={`${industry.name} — fire protection by ANTUM`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 46vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" aria-hidden="true" />
                      {/* Floating icon chip */}
                      <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white/95 px-3.5 py-2 shadow-md backdrop-blur">
                        <Icon className="size-4 text-brand-red" strokeWidth={1.8} aria-hidden="true" />
                        <span className="text-xs font-bold text-navy">{industry.name}</span>
                      </span>
                    </div>
                  </Reveal>

                  {/* Copy */}
                  <Reveal delay={0.1} className={flipped ? "lg:order-1" : ""}>
                    <span className="mb-4 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] text-brand-red uppercase">
                      <span className="gradient-line h-[3px] w-6 rounded-full" aria-hidden="true" />
                      0{i + 1} — {industry.name}
                    </span>

                    <h3 className="font-heading text-2xl leading-tight font-bold text-navy sm:text-3xl">
                      Fire protection for {industry.name.toLowerCase()}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">{industry.blurb}</p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      {/* Typical risks */}
                      <div>
                        <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy uppercase">
                          <AlertTriangle className="size-4 text-brand-red" aria-hidden="true" />
                          Typical risks
                        </h4>
                        <ul className="space-y-2">
                          {industry.risks.map((risk) => (
                            <li key={risk} className="flex items-start gap-2 text-sm text-muted">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-red/70" aria-hidden="true" />
                              {risk}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solutions */}
                      <div>
                        <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-navy uppercase">
                          <CheckCircle2 className="size-4 text-brand-orange" aria-hidden="true" />
                          Our solutions
                        </h4>
                        <ul className="space-y-2">
                          {industry.solutions.map((sol) => (
                            <li key={sol} className="flex items-start gap-2 text-sm text-muted">
                              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                              {sol}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-brand-red"
                    >
                      Discuss your site →
                    </Link>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="bg-offwhite pt-4">
        <CtaBanner
          title="Want references in your industry?"
          description="Tell us about your facility — we'll share comparable projects and recommend the right fire protection scope."
        />
      </div>
    </>
  );
}
