"use client";

import { whyChooseUs } from "@/config/data";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** HOME · 5 — Why choose us: 2×3 grid of feature blocks (3×2 on desktop). */
export default function WhyChooseUs() {
  return (
    <section className="bg-offwhite py-20 sm:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="why-heading"
            eyebrow="Why choose us"
            title="Safety-first. Standards-driven. Accountable."
            description="The six reasons facility managers keep calling us back — and referring us onward."
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {whyChooseUs.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
            >
              <span className="gradient-line absolute top-0 left-6 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-12" aria-hidden="true" />
              <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-offwhite text-navy transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white">
                <Icon className="size-5.5 w-5.5 h-5.5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-base font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
