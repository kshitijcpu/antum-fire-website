"use client";

import { motion } from "framer-motion";

/**
 * Sticky category filter bar with a sliding gradient indicator
 * (framer layoutId). Used on Services & Products.
 */
export default function TabsBar({
  tabs,
  active,
  onChange,
  label = "Filter categories",
}: {
  tabs: readonly string[];
  active: string;
  onChange: (tab: string) => void;
  label?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="sticky top-16 z-30 -mx-4 border-b border-line bg-white/85 px-4 py-3 backdrop-blur-md sm:top-[72px] sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
    >
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                isActive ? "text-white" : "text-muted hover:bg-offwhite hover:text-navy"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="tab-pill"
                  className="gradient-line absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
