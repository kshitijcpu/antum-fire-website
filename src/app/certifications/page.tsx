import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";

import { certifications, standardsFollowed } from "@/config/data";
import { site } from "@/config/site";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import CertLightbox from "@/components/certifications/CertLightbox";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Certifications & Compliance — ISO, Fire Dept. Approvals, NFPA",
  description:
    "Our licences, ISO certification, fire service approvals, OEM partnerships and the NFPA / IS standards every ANTUM project follows.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Certifications"
        title="Compliance, documented"
        description="Approvals are not paperwork — they're proof the system will do its job. Here's ours."
        breadcrumb="Certifications & Compliance"
      />

      {/* ── Licence / approval cards ─────────────────────── */}
      <section className="py-16 sm:py-20" aria-label="Certificates and licences">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Documents"
              title="Licences, certifications & approvals"
              description="Click any card to preview or download the compliance document."
            />
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {certifications.map((cert, i) => (
              <CertLightbox key={cert.title} index={i} />
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Standards we follow ──────────────────────────── */}
      <section className="relative bg-navy py-16 sm:py-20" aria-labelledby="standards-heading">
        <span className="gradient-line absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              id="standards-heading"
              theme="dark"
              eyebrow="Standards we follow"
              title="NFPA, IS and local fire norms — no shortcuts"
              description="Every design cites the code it satisfies; every test report references it back."
            />
          </Reveal>

          <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.05}>
            {standardsFollowed.map((std) => (
              <div
                key={std.code}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/50 hover:bg-white/[0.07]"
              >
                <p className="font-heading text-base font-bold text-white transition-colors group-hover:text-brand-orange">
                  {std.code}
                </p>
                <p className="mt-1 text-[0.7rem] text-white/60">{std.name}</p>
              </div>
            ))}
          </RevealGroup>

          {/* Note card */}
          <Reveal delay={0.1} className="mt-10 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <FileText className="mt-0.5 size-5 shrink-0 text-brand-orange" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-white/70">
              Project-specific test reports (hydrostatic, flow, discharge, alarm) are handed over
              at commissioning — and third-party lab reports are available on request. Email{" "}
              <a href={site.emailHref} className="font-semibold text-brand-orange hover:underline">
                {site.email}
              </a>{" "}
              for copies.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Download master pack */}
      <section className="py-14" aria-label="Certificate pack download">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-lg font-bold text-navy sm:text-xl">
              Need the full certification pack?
            </h2>
            <p className="mt-1 text-sm text-muted">
              One PDF with all licences &amp; approvals — ready for your vendor registration.
            </p>
          </div>
          <a
            href="/brochures/certification-pack.pdf"
            download
            className="btn-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-sm"
          >
            <Download className="size-4" aria-hidden="true" />
            Download pack (PDF)
          </a>
        </div>
      </section>

      <CtaBanner
        title="Auditing us — or need compliance for your own site?"
        description="We support vendor audits, client approvals and full NOC documentation without drama."
      />
    </>
  );
}
