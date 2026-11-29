import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";

import {
  certificationStrip,
  coreValues,
  mission,
  stats,
  team,
  vision,
} from "@/config/data";

/* Inline LinkedIn glyph (lucide v1 dropped brand icons) */
function LinkedinGlyph({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.06h4.52V23H.24V8.06zM8.34 8.06h4.33v2.04h.06c.6-1.14 2.08-2.34 4.28-2.34 4.57 0 5.42 3.01 5.42 6.92V23h-4.52v-6.57c0-1.57-.03-3.58-2.18-3.58-2.18 0-2.51 1.7-2.51 3.47V23H8.34V8.06z" />
    </svg>
  );
}
import PageBanner from "@/components/ui/PageBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CtaBanner from "@/components/ui/CtaBanner";
import Counter from "@/components/ui/Counter";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet ANTUM Fire Solutions — certified fire protection engineers delivering end-to-end fire safety for industries since 2010. Our story, values, leadership and licences.",
  alternates: { canonical: "/about" },
};

/* ── Mission / Vision / Values cards ───────────────────────── */
function PrincipleCards() {
  const cards = [
    {
      eyebrow: "Mission",
      text: mission.text,
      icon: Quote,
      chips: null as string[] | null,
    },
    {
      eyebrow: "Vision",
      text: vision.text,
      icon: Quote,
      chips: null,
    },
    {
      eyebrow: "Core Values",
      text: "The four words we hire by, quote by and get measured by.",
      icon: Quote,
      chips: coreValues.map((v) => v.title),
    },
  ];

  return (
    <RevealGroup className="grid gap-6 md:grid-cols-3" stagger={0.12}>
      {cards.map((card, i) => (
        <div
          key={card.eyebrow}
          className="group relative flex flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
        >
          <span
            className="gradient-line absolute top-0 left-7 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-14"
            aria-hidden="true"
          />
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand-red uppercase">
            <span className="gradient-line h-[3px] w-5 rounded-full" aria-hidden="true" />
            {card.eyebrow}
          </span>
          <p className="flex-1 text-sm leading-relaxed text-muted">{card.text}</p>

          {/* Core-values chips on the third card */}
          {card.chips && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {coreValues.map((v) => (
                <li
                  key={v.title}
                  className="rounded-full border border-line bg-offwhite px-3 py-1 text-xs font-semibold text-navy transition-colors group-hover:border-brand-orange/40"
                  title={v.text}
                >
                  {v.title}
                </li>
              ))}
            </ul>
          )}
          <span className="mt-5 text-[0.65rem] text-muted/70">0{i + 1}</span>
        </div>
      ))}
    </RevealGroup>
  );
}

/* ══════════════════════════════════════════════════════════ */
export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About ANTUM"
        title="Built on vigilance. Engineered for precision."
        description="Fifteen years of protecting people, plants and continuity — one certified, accountable team at a time."
        breadcrumb="About Us"
      />

      {/* ── Company story ──────────────────────────────────── */}
      <section className="py-20 sm:py-24" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal className="relative">
            <span
              className="absolute -top-5 -right-5 h-44 w-44 rounded-3xl bg-gradient-to-br from-brand-orange/18 to-brand-red/15"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line shadow-soft">
              <Image
                src="/images/about-story.jpg"
                alt="ANTUM engineers reviewing fire protection plans at a construction site"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
            {/* Floating experience badge */}
            <div className="absolute -bottom-7 left-6 rounded-2xl bg-gradient-to-br from-brand-red to-brand-orange px-7 py-5 text-center shadow-glow">
              <p className="font-heading text-3xl font-bold text-white">
                15<span className="text-white/80">+</span>
              </p>
              <p className="text-[0.7rem] font-semibold tracking-wide text-white/90">
                Years of Experience
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <SectionHeading
              align="left"
              id="story-heading"
              eyebrow="Our story"
              title="From a two-engineer outfit to a pan-India safety partner"
              description="ANTUM Fire Solutions began in 2010 with a simple frustration: fire systems that passed inspection but wouldn't survive contact with a real emergency."
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                We started by fixing what others installed — chronic leaks, dead zones, panels
                in permanent fault — and rebuilt our practice around one rule: every system must
                be proven by testing, not promised by paperwork.
              </p>
              <p>
                Today our certified team designs, installs, commissions and maintains protection
                across factories, warehouses, power plants, pharma campuses, data centres and
                buildings — with the same obsession that started it.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/services" variant="outline">
                Explore Our Services →
              </Button>
              <Button href="/projects" variant="primary">
                See Our Projects
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Mission / Vision / Core values ─────────────────── */}
      <section className="bg-offwhite py-20 sm:py-24" aria-label="Mission, vision and values">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="What drives us"
              title="Mission, vision and the values behind both"
            />
          </Reveal>
          <div className="mt-12">
            <PrincipleCards />
          </div>

          {/* Core values detail (4 items) */}
          <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {coreValues.map((v) => (
              <div key={v.title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="font-heading text-sm font-bold text-navy">
                  <span className="text-gradient-brand mr-2">●</span>
                  {v.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Leadership / team ──────────────────────────────── */}
      <section className="py-20 sm:py-24" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              id="team-heading"
              eyebrow="Leadership"
              title="The people who sign off on every system"
              description="Experienced, certified, and personally accountable for every project."
            />
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {team.map((member) => (
              <article
                key={member.role}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
              >
                {/* Initials avatar */}
                <div className="relative mx-auto mb-5 h-28 w-28">
                  <span
                    className="absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: "linear-gradient(135deg,#D12122,#EF7C00)" }}
                    aria-hidden="true"
                  />
                  <span className="relative flex h-full w-full items-center justify-center rounded-full bg-navy font-heading text-3xl font-bold text-white transition-transform duration-300 group-hover:scale-105">
                    {member.initials}
                  </span>
                  <span className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#0A66C2] text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <LinkedinGlyph />
                    <span className="sr-only">{member.name} on LinkedIn</span>
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-navy">{member.name}</h3>
                <p className="mt-0.5 text-xs font-semibold tracking-wide text-brand-red uppercase">
                  {member.role}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{member.bio}</p>
              </article>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Certifications strip ───────────────────────────── */}
      <section className="border-y border-line bg-offwhite py-14" aria-label="Certifications and licences">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-8 text-center text-xs font-semibold tracking-[0.22em] text-muted uppercase">
              Licensed, certified, audited
            </p>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" stagger={0.06}>
            {certificationStrip.map(({ icon: Icon, label, note }) => (
              <div
                key={label}
                className="group flex flex-col items-center rounded-xl border border-line bg-white px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-card"
              >
                <Icon className="mb-2 size-6 text-brand-red transition-colors group-hover:text-brand-orange" strokeWidth={1.8} aria-hidden="true" />
                <p className="text-xs font-bold text-navy">{label}</p>
                <p className="mt-0.5 text-[0.65rem] text-muted">{note}</p>
              </div>
            ))}
          </RevealGroup>
          <Reveal className="mt-7 text-center">
            <Link href="/certifications" className="text-sm font-semibold text-navy transition-colors hover:text-brand-red">
              View all certifications →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Counters ───────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy py-14" aria-label="Company statistics">
        <span className="gradient-line absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 text-center lg:grid-cols-4 sm:px-6">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <p className="font-heading text-4xl font-bold text-white sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-white/60 sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────── */}
      <div className="pt-16">
        <CtaBanner
          title="Looking for a team that treats safety like engineering?"
          description="Let's discuss your site — survey, design, installation or AMC. Request a quote on our Contact page."
        />
      </div>
    </>
  );
}
