"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";

import { projects } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Carousel from "@/components/ui/Carousel";

/** HOME · 8 — Featured project cards in a snap carousel. */
export default function FeaturedProjects() {
  const cards = projects.slice(0, 4).map((p) => (
    <article
      key={p.slug}
      className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={p.image}
          alt={p.title}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 32vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[0.65rem] font-bold tracking-wide text-navy uppercase backdrop-blur">
          {p.service}
        </span>
        {/* Hover overlay */}
        <span
          className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/25"
          aria-hidden="true"
        />
      </div>

      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-brand-red">
          <MapPin className="size-3.5" aria-hidden="true" />
          {p.location}
        </p>
        <h3 className="mt-2 font-heading text-base leading-snug font-bold text-navy transition-colors group-hover:text-brand-red">
          {p.title}
        </h3>
        <p className="mt-1.5 text-xs text-muted">
          {p.industry} · {p.year} · {p.area}
        </p>

        <Link
          href={`/projects/${p.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-brand-red"
          aria-label={`View project: ${p.title}`}
        >
          View case study
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  ));

  return (
    <section className="py-20 sm:py-24" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Featured projects"
            title="Delivered where downtime wasn’t an option"
            description="A few recent commissions across logistics, pharma, data and energy."
          />
        </Reveal>

        <div className="mt-12">
          <Carousel
            items={cards}
            itemClassName="w-[86%] sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)]"
            ariaLabel="Featured projects"
          />
        </div>

        <Reveal className="mt-6 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-brand-red"
          >
            See all projects →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
