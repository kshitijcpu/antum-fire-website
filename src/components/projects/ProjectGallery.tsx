"use client";

import Image from "next/image";
import { useState } from "react";

import Lightbox from "@/components/ui/Lightbox";

/**
 * Project gallery — click any thumb for a lightbox view with
 * keyboard-accessible prev/next controls.
 */
export default function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  const safeIndex = index % images.length;
  const step = (dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line transition-all hover:-translate-y-0.5 hover:border-brand-orange/50 hover:shadow-card"
            aria-label={`Open image ${i + 1} of ${images.length} — ${title}`}
          >
            <Image
              src={src}
              alt={`${title} — photo ${i + 1}`}
              fill
              sizes="(max-width: 640px) 30vw, 240px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <Lightbox open={open} onClose={() => setOpen(false)} label={`${title} gallery`}>
        <div className="relative aspect-[16/10] bg-navy">
          <Image
            src={images[safeIndex]}
            alt={`${title} — photo ${safeIndex + 1}`}
            fill
            sizes="(max-width: 1024px) 92vw, 900px"
            className="object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3">
          <button
            type="button"
            onClick={() => step(-1)}
            className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-navy transition hover:border-brand-red hover:text-brand-red"
          >
            ← Prev
          </button>
          <span className="text-xs text-muted">
            {safeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            className="rounded-full border border-line px-4 py-1.5 text-xs font-semibold text-navy transition hover:border-brand-red hover:text-brand-red"
          >
            Next →
          </button>
        </div>
      </Lightbox>
    </>
  );
}
