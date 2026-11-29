"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";

const KEY = "antum-cookie-consent";

/**
 * Lightweight cookie notice (no tracking is loaded until the user
 * accepts — see Analytics.tsx, which reads the same storage key).
 */
export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        // slight delay so it doesn't fight the preloader
        const t = setTimeout(() => setVisible(true), 4500);
        return () => clearTimeout(t);
      }
    } catch {
      /* storage blocked (e.g. strict privacy mode) — skip notice safely */
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new Event("antum-consent-change"));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 z-[80] max-w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-5 shadow-soft"
        >
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-offwhite text-brand-orange">
              <Cookie className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-navy">We value your privacy</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                We use cookies to improve your experience and understand how the site is
                used. Analytics only load with your consent.
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => decide("accepted")}
              className="btn-gradient flex-1 rounded-full px-4 py-2 text-xs font-semibold"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => decide("declined")}
              className="flex-1 rounded-full border border-line px-4 py-2 text-xs font-semibold text-navy transition hover:border-navy"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
