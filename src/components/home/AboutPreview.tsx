"use client";

import Image from "next/image";
import { Check } from "lucide-react";

import { aboutPreview } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

/** HOME · 3 — About preview: image + story + tick highlights. */
export default function AboutPreview() {
  return (
    <section className="bg-offwhite py-20 sm:py-24" aria-labelledby="about-preview-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image side */}
        <Reveal className="relative">
          <span
            className="absolute -top-5 -left-5 h-40 w-40 rounded-3xl bg-gradient-to-br from-brand-red/15 to-brand-orange/20 lg:h-48 lg:w-48"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line shadow-soft">
            <Image
              src="/images/about-story.jpg"
              alt="ANTUM engineers reviewing fire protection drawings on site"
              fill
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          {/* Years-of-experience floating badge */}
          <div className="absolute -right-3 -bottom-6 rounded-2xl bg-gradient-to-br from-brand-red to-brand-orange px-6 py-5 text-center shadow-glow sm:-right-6">
            <p className="font-heading text-3xl font-bold text-white">
              10<span className="text-white/80">+</span>
            </p>
            <p className="text-[0.7rem] font-semibold tracking-wide text-white/90">
              Years of Experience
            </p>
          </div>
        </Reveal>

        {/* Text side */}
        <Reveal delay={0.12}>
          <SectionHeading
            align="left"
            eyebrow="Who we are"
            title="Fire protection, engineered end-to-end"
            description={aboutPreview.story[0]}
          />

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {aboutPreview.story[1]}
          </p>

          {/* Tick highlights */}
          <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
            {aboutPreview.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm font-medium text-navy">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-white">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button href="/about" variant="outline">
              Learn More About Us →
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
