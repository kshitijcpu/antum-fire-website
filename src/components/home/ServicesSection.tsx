"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { services } from "@/config/data";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientCard from "@/components/ui/GradientCard";
import Magnetic from "@/components/ui/Magnetic";

/** HOME · 4 — Six service cards with hover lift + gradient border reveal. */
export default function ServicesSection() {
  const featured = services.slice(0, 6);

  return (
    <section className="py-20 sm:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title="Complete fire protection under one accountable team"
            description="Six core disciplines — engineered, installed and maintained to NFPA and IS standards."
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {featured.map(({ slug, title, icon: Icon, short }) => (
            <GradientCard key={slug}>
              <div className="flex h-full flex-col">
                {/* Icon — swaps to brand gradient on hover */}
                <span className="mb-5 flex size-13 items-center justify-center rounded-xl bg-offwhite text-navy transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white group-hover:shadow-glow">
                  <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                </span>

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
          ))}
        </RevealGroup>

        {/* Full-services link */}
        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Magnetic>
            <Link
              href="/services"
              className="btn-gradient btn-shine inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold shadow-sm"
            >
              View all services
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
