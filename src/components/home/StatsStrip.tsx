"use client";

import Counter from "@/components/ui/Counter";
import { RevealGroup } from "@/components/ui/Reveal";
import { stats } from "@/config/data";

/** HOME · 2 — Navy stats band with count-up numbers. */
export default function StatsStrip() {
  return (
    <section id="stats" className="relative overflow-hidden bg-navy" aria-label="Company statistics">
      {/* Subtle dot texture */}
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#EF7C00 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden="true"
      />
      <span className="gradient-line absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4" stagger={0.12}>
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center lg:border-r lg:border-white/10 lg:last:border-r-0"
            >
              <p className="font-heading text-4xl font-bold text-white sm:text-5xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-medium tracking-wide text-white/60 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
