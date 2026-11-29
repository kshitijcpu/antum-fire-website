"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Lightweight snap-scroll carousel with prev/next controls.
 * Native scrolling = smooth at 60fps and touch-friendly.
 */
export default function Carousel({
  items,
  itemClassName = "w-[85%] sm:w-[48%] lg:w-[32%]",
  ariaLabel = "Carousel",
}: {
  items: ReactNode[];
  itemClassName?: string;
  ariaLabel?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="relative" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-2 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          disabled={!canPrev}
          aria-label="Previous slide"
          className="flex size-10 items-center justify-center rounded-full border border-line text-navy transition-all hover:border-brand-red hover:text-brand-red disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy(1)}
          disabled={!canNext}
          aria-label="Next slide"
          className="flex size-10 items-center justify-center rounded-full border border-line text-navy transition-all hover:border-brand-red hover:text-brand-red disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
