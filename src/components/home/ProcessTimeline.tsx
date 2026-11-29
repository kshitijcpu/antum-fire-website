"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import { processSteps } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * HOME · 6 — “How we work” horizontal timeline.
 * The connecting gradient line draws itself as the section
 * scrolls into view (scaleX bound to scroll progress).
 * Collapses to a vertical timeline on mobile.
 */
export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "center 0.55"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="py-20 sm:py-24" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="process-heading"
            eyebrow="How we work"
            title="From survey to sign-off in five clear steps"
            description="One team stays with you across every stage — no handoffs, no finger-pointing."
          />
        </Reveal>

        <div ref={ref} className="relative mt-16">
          {/* ── Desktop: horizontal line that draws on scroll ── */}
          <div className="absolute top-7 right-[10%] left-[10%] hidden h-[3px] rounded-full bg-line lg:block" aria-hidden="true">
            <motion.span
              style={{ scaleX: reduce ? 1 : lineScale }}
              className="gradient-line absolute inset-0 origin-left rounded-full"
            />
          </div>

          {/* ── Mobile: vertical line ───────────────────────── */}
          <div className="absolute top-0 bottom-0 left-7 w-[3px] rounded-full bg-line lg:hidden" aria-hidden="true">
            <motion.span
              style={{ scaleY: reduce ? 1 : lineScale }}
              className="gradient-line absolute inset-0 origin-top rounded-full"
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map(({ icon: Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex gap-5 lg:flex-col lg:text-center"
              >
                {/* Step node */}
                <div className="relative z-10 shrink-0">
                  <span className="flex size-14 items-center justify-center rounded-2xl border border-line bg-white text-navy shadow-card transition-all duration-300 group-hover:border-transparent lg:group-hover:bg-gradient-to-br lg:group-hover:from-brand-red lg:group-hover:to-brand-orange lg:group-hover:text-white">
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-navy text-[0.6rem] font-bold text-white">
                    {i + 1}
                  </span>
                </div>

                <div className="lg:mt-1">
                  <h3 className="font-heading text-base font-bold text-navy">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
