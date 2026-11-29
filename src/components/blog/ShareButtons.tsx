"use client";

import { useEffect, useState } from "react";

/**
 * Share buttons for blog articles (X / LinkedIn / Facebook / WhatsApp).
 * URLs are computed client-side from the current location.
 */
export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    // Async (timer) update — avoids cascading renders on mount
    const id = setTimeout(() => setUrl(window.location.href), 0);
    return () => clearTimeout(id);
  }, []);

  const shares = [
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Share this article">
      <span className="text-xs font-bold tracking-wide text-muted uppercase">Share</span>
      {shares.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${s.label}`}
          className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-brand-orange hover:text-brand-red"
        >
          {s.label}
        </a>
      ))}
    </div>
  );
}
