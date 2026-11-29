"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { industries } from "@/config/data";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** HOME · 7 — Industry tiles with image overlays (horizontal scroller on mobile). */
export default function IndustriesStrip() {
  return (
    <section className="bg-offwhite py-20 sm:py-24" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries we serve"
            title="Protection shaped around your risk profile"
            description="Ten sectors, each with its own hazards, codes and operational constraints — we design for yours."
          />
        </Reveal>

        {/* Horizontal snap-scroller (mobile) → full grid (desktop) */}
        <RevealGroup
          className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-5 [&::-webkit-scrollbar]:hidden"
          itemClassName="w-[68vw] shrink-0 snap-start sm:w-[42vw] md:w-auto"
          stagger={0.06}
        >
          {industries.slice(0, 10).map(({ slug, name, icon: Icon, image }) => (
            <Link
              key={slug}
              href={`/projects#${slug}`}
              className="group relative block aspect-[4/5] h-full w-full overflow-hidden rounded-2xl border border-line bg-navy shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft md:aspect-auto md:h-72"
            >
              {/* Image + navy overlay */}
              <Image
                src={image}
                alt={`${name} fire protection`}
                fill
                sizes="(max-width: 768px) 68vw, (max-width: 1024px) 42vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/10 transition-opacity duration-300 group-hover:from-navy/95 group-hover:via-navy/60"
                aria-hidden="true"
              />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-white/12 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange">
                  <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="flex items-end justify-between gap-2 font-heading text-sm leading-snug font-bold text-white sm:text-base">
                  {name}
                  <ArrowUpRight
                    className="size-4 shrink-0 -translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </Link>
          ))}
        </RevealGroup>

        <Reveal className="mt-8 text-center">
          <Link
            href="/projects#industries"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-brand-red"
          >
            Explore industries &amp; projects →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
