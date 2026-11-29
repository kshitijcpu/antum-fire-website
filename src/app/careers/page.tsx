import type { Metadata } from "next";
import Image from "next/image";
import { Briefcase, Clock, MapPin, Users } from "lucide-react";

import { culture, jobs } from "@/config/data";
import { site } from "@/config/site";
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import ApplyModal from "@/components/careers/ApplyModal";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Careers — Join Our Fire Safety Team",
  description:
    "Open roles at ANTUM Fire Solutions: fire protection engineers, site supervisors, AMC technicians and sales engineers. Certification sponsorship and a field-first culture.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageBanner
        eyebrow="Careers"
        title="Work that literally protects people"
        description="Certified teams, real responsibility, and pride you can point at on any skyline."
        breadcrumb="Careers"
      />

      {/* ── Culture blurb ────────────────────────────────── */}
      <section className="py-16 sm:py-20" aria-labelledby="culture-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src="/images/careers.jpg"
                alt="Hard hats on blueprints at an ANTUM project site"
                fill
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
            <span
              className="absolute -bottom-5 -right-3 rounded-2xl bg-navy px-5 py-4 text-center shadow-soft sm:-right-6"
            >
              <Users className="mx-auto mb-1 size-5 text-brand-orange" aria-hidden="true" />
              <p className="text-[0.65rem] font-semibold text-white/70">Growing every quarter</p>
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              align="left"
              id="culture-heading"
              eyebrow="Life at ANTUM"
              title="A field-first culture with a safety obsession"
              description="We hire for curiosity and integrity, then fund the certifications that make you dangerous (in a good way)."
            />
            <ul className="mt-7 space-y-4">
              {culture.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm leading-relaxed text-navy">
                  <span className="gradient-line mt-1 h-[3px] w-5 shrink-0 rounded-full" aria-hidden="true" />
                  {perk}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Open roles ───────────────────────────────────── */}
      <section className="bg-offwhite py-16 sm:py-20" aria-labelledby="roles-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              id="roles-heading"
              eyebrow="Open positions"
              title="Roles we’re hiring for"
              description="Current openings across engineering, execution, and maintenance."
            />
          </Reveal>

          <RevealGroup className="mt-10 space-y-4" stagger={0.08}>
            {jobs.map((job) => (
              <article
                key={job.title}
                className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-offwhite text-brand-red transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white">
                      <Briefcase className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-navy">{job.title}</h3>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-[0.65rem] font-bold text-brand-red uppercase">
                      {job.type}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{job.blurb}</p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {job.exp}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" aria-hidden="true" />
                      {job.team}
                    </span>
                  </div>
                </div>

                <ApplyModal jobTitle={job.title} />
              </article>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mt-8 rounded-2xl border border-dashed border-line bg-white p-6 text-center">
            <p className="text-sm font-semibold text-navy">
              Don&rsquo;t see your role? We still want to hear from good people.
            </p>
            <p className="mt-1 text-xs text-muted">
              Send a speculative application to{" "}
              <a href={site.emailHref} className="font-semibold text-brand-red hover:underline">
                {site.email}
              </a>{" "}
              with your CV.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Know someone who’d be perfect?"
        description="Share these openings — successful referrals earn a bonus once the hire completes probation."
      />
    </>
  );
}
