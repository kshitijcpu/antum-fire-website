"use client";

import { useState } from "react";
import { Download, FileBadge, X } from "lucide-react";

import GradientCard from "@/components/ui/GradientCard";
import Lightbox from "@/components/ui/Lightbox";
import { certifications } from "@/config/data";

/**
 * Certifications — card that opens a PDF preview lightbox.
 * Sample PDFs live in /public/certificates.
 * Reads its data from the client bundle (icon components cannot
 * cross the server → client component boundary).
 */
export default function CertLightbox({ index }: { index: number }) {
  const [open, setOpen] = useState(false);
  const cert = certifications[index];
  if (!cert) return null;
  const Icon = cert.icon;
  const pdfSrc = `/certificates/certificate-${index + 1}.pdf`;

  return (
    <>
      <GradientCard as="article">
        <div className="flex h-full flex-col">
          <div className="mb-4 flex items-start justify-between">
            <span className="flex size-12 items-center justify-center rounded-xl bg-offwhite text-brand-red transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white">
              <Icon className="size-5.5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="rounded-full border border-line px-2.5 py-1 text-[0.6rem] font-bold tracking-wide text-muted uppercase">
              PDF
            </span>
          </div>

          <h3 className="font-heading text-base leading-snug font-bold text-navy transition-colors group-hover:text-brand-red">
            {cert.title}
          </h3>
          <dl className="mt-3 space-y-1 text-xs text-muted">
            <div className="flex gap-2">
              <dt className="font-semibold text-navy">Issuer:</dt>
              <dd>{cert.issuer}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-navy">No.:</dt>
              <dd>{cert.number}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-navy">Validity:</dt>
              <dd>{cert.validity}</dd>
            </div>
          </dl>
          <p className="mt-3 flex-1 text-xs leading-relaxed text-muted">{cert.note}</p>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex-1 rounded-full border-2 border-navy px-4 py-2 text-xs font-bold text-navy transition hover:bg-navy hover:text-white"
              aria-label={`Preview ${cert.title}`}
            >
              View certificate
            </button>
            <a
              href={pdfSrc}
              download
              aria-label={`Download ${cert.title}`}
              className="flex size-9 items-center justify-center rounded-full bg-offwhite text-navy transition hover:bg-gradient-to-br hover:from-brand-red hover:to-brand-orange hover:text-white"
            >
              <Download className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </GradientCard>

      {/* PDF preview lightbox */}
      <Lightbox open={open} onClose={() => setOpen(false)} label={`${cert.title} preview`}>
        <div className="border-b border-line px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-offwhite text-brand-red">
                <FileBadge className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{cert.title}</p>
                <p className="text-xs text-muted">
                  {cert.issuer} · {cert.validity}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={pdfSrc}
                download
                className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-navy transition hover:border-brand-red hover:text-brand-red"
              >
                Download
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close preview"
                className="flex size-8 items-center justify-center rounded-full border border-line text-muted transition hover:border-brand-red hover:text-brand-red"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Embedded PDF viewer */}
        <iframe
          src={pdfSrc}
          title={`${cert.title} PDF`}
          referrerPolicy="same-origin"
          className="h-[62vh] w-full border-0 bg-offwhite"
        />
      </Lightbox>
    </>
  );
}
