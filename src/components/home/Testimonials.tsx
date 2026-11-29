"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

import { testimonials } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * HOME · 9 — Auto-sliding testimonial cards.
 * Pauses on hover/focus; dot controls for manual navigation;
 * respects reduced-motion (static list instead).
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  /* Only rotate while the section is on-screen — saves battery/frames
     (and main-thread work) when it is scrolled out of view. */
  const inView = useInView(sectionRef, { amount: 0.15 });

  useEffect(() => {
    if (paused || reduce || !inView) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, reduce, inView]);

  const current = testimonials[index % Math.max(testimonials.length, 1)];
  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      className="bg-offwhite py-20 sm:py-24"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Client voices"
            title="Trusted by the people responsible for safety"
          />
        </Reveal>

        <Reveal delay={0.1} className="relative mt-12">
          {/* Quote card */}
          <div className="card-soft relative overflow-hidden p-7 sm:p-10">
            {/* Big decorative quote mark */}
            <svg
              className="absolute -top-4 right-5 size-24 text-brand-red/10"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.17 6C5.42 6 4 7.43 4 9.19c0 1.75 1.42 3.18 3.17 3.18.28 0 .5-.22.5-.5s-.22-.5-.5-.5C5.97 11.37 5 10.5 5 9.19 5 7.98 5.97 7 7.17 7c.06 0 .11 0 .17.01C7.07 5.86 6.16 4.96 5 4.5l-.5.87C5.79 6.14 6.77 6.9 7.17 8.06 7.1 7.66 7 7.34 7 7c0-.55.45-1 1-1h-.83zm9 0C14.42 6 13 7.43 13 9.19c0 1.75 1.42 3.18 3.17 3.18.28 0 .5-.22.5-.5s-.22-.5-.5-.5c-.7 0-1.57-.87-1.57-2.18 0-1.21.97-2.19 2.17-2.19.06 0 .11 0 .17.01-.27-1.15-1.18-2.05-2.34-2.51L14 4.87c1.29.64 2.27 1.4 2.67 2.56-.07-.4-.17-.72-.5-1.06 0-.55.45-1 1-1h-.83z" />
            </svg>

            <div className="mb-4 flex gap-1" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-4.5 ${i < current.rating ? "fill-brand-orange text-brand-orange" : "text-line"}`}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Sliding text */}
            <div className="min-h-[130px] sm:min-h-[110px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-base leading-relaxed text-navy sm:text-lg">
                    “{current.quote}”
                  </p>
                  <footer className="mt-5 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-sm font-bold text-white">
                      {current.name.replace(/[[\]]/g, "").charAt(0) || "C"}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">{current.name}</p>
                      <p className="text-xs text-muted">
                        {current.role}, {current.company}
                      </p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Dot controls */}
          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "gradient-line w-7" : "w-2 bg-line hover:bg-muted/50"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
