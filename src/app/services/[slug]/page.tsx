import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  Download,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { services } from "@/config/data";
import { site } from "@/config/site";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import QuoteButton, { CallButton } from "@/components/ui/QuoteButton";

/* Prerender every service detail page */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.title} — Installation, Testing & Maintenance`,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.title, description: service.short },
  };
}

export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);
  const faqs = service.faq.map((f) => ({ question: f.q, answer: f.a }));

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy">
        <span className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-brand-red/30 blur-3xl" aria-hidden="true" />
        <span className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-brand-orange/25 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/60 sm:text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-brand-orange">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="transition-colors hover:text-brand-orange">Services</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-brand-orange" aria-current="page">{service.title}</li>
            </ol>
          </nav>

          <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-white/10 text-brand-orange backdrop-blur">
            <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h1 className="max-w-3xl font-heading text-3xl leading-[1.12] font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {service.short}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <QuoteButton label="Request a Quote" />
            <CallButton outline />
          </div>
        </div>
        <span className="gradient-line absolute inset-x-0 bottom-0 h-1" aria-hidden="true" />
      </section>

      {/* ── Body + sticky sidebar ────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:gap-14 lg:px-8">
          {/* ── Main column ─────────────────────────────── */}
          <div>
            {/* Overview */}
            <Reveal>
              <h2 id="overview" className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{service.overview}</p>
            </Reveal>

            {/* Key features */}
            <Reveal className="mt-12">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Key features</h2>
              <RevealGroup className="mt-5 grid gap-3 sm:grid-cols-2" stagger={0.06}>
                {service.features.map((f) => (
                  <div key={f} className="group flex items-start gap-3 rounded-xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-orange/40 hover:shadow-card">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-orange text-white">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-navy">{f}</span>
                  </div>
                ))}
              </RevealGroup>
            </Reveal>

            {/* Applicable industries + standards */}
            <Reveal className="mt-12 grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Applicable industries</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.industries.map((ind) => (
                    <li
                      key={ind}
                      className="rounded-full border border-line bg-offwhite px-3.5 py-1.5 text-xs font-semibold text-navy"
                    >
                      {ind}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Standards followed</h2>
                <ul className="mt-4 space-y-2">
                  {service.standards.map((std) => (
                    <li key={std} className="flex items-center gap-2 text-sm font-medium text-navy">
                      <ShieldCheck className="size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                      {std}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Process steps */}
            <Reveal className="mt-12">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">How we deliver</h2>
              <ol className="mt-5 space-y-4">
                {service.steps.map((step, i) => (
                  <li key={step} className="group flex gap-4">
                    <span className="gradient-line flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white shadow-sm">
                      {i + 1}
                    </span>
                    <div className="flex-1 rounded-xl border border-line bg-white p-4 transition-all group-hover:-translate-y-0.5 group-hover:border-brand-orange/40 group-hover:shadow-card">
                      <p className="text-sm font-semibold text-navy">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Benefits */}
            <Reveal className="mt-12">
              <div className="rounded-2xl bg-navy p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">Benefits</h2>
                <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* FAQ */}
            <Reveal className="mt-12">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                {service.title} — FAQ
              </h2>
              <div className="mt-5">
                <Accordion items={faqs} />
              </div>
            </Reveal>

            {/* Related services */}
            {related.length > 0 && (
              <Reveal className="mt-14">
                <SectionHeading
                  align="left"
                  eyebrow="Related services"
                  title="Often combined with this system"
                />
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {related.map(({ slug: rslug, title, icon: RIcon, short }) => (
                    <Link
                      key={rslug}
                      href={`/services/${rslug}`}
                      className="group rounded-xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand-orange/50 hover:shadow-soft"
                    >
                      <RIcon className="mb-3 size-5 text-brand-red transition-colors group-hover:text-brand-orange" strokeWidth={1.8} aria-hidden="true" />
                      <p className="font-heading text-sm font-bold text-navy">{title}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">{short}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy transition group-hover:text-brand-red">
                        Learn more <ArrowRight className="size-3" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* ── Sticky sidebar ───────────────────────────── */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <p className="mb-1 text-xs font-semibold tracking-[0.15em] text-brand-red uppercase">
                  Need this system?
                </p>
                <h3 className="font-heading text-base font-bold text-navy">
                  Request a Quote
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Share your site details on our Contact Us page and our engineers will prepare a tailored proposal.
                </p>
                <QuoteButton label="Request a Quote" className="mt-4 w-full justify-center" />
              </div>

              {/* Brochure download */}
              <a
                href="/brochures/antum-service-brochure.pdf"
                download
                className="flex items-center gap-3 rounded-2xl border border-line bg-offwhite p-4 text-navy transition-all hover:-translate-y-0.5 hover:border-brand-orange/50 hover:shadow-card"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-red shadow-sm">
                  <Download className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold">Download brochure</span>
                  <span className="block text-xs text-muted">PDF · systems overview</span>
                </span>
              </a>

              {/* Call numbers */}
              <div className="flex flex-col items-center gap-1 rounded-2xl border-2 border-navy px-5 py-3 text-sm font-bold text-navy">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <Phone className="size-3.5 text-brand-red" aria-hidden="true" />
                  Call us
                </span>
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                  <a href={site.phones[0].href} className="transition-colors hover:text-brand-red">
                    {site.phones[0].display}
                  </a>
                  <span className="text-muted/50" aria-hidden="true">/</span>
                  <a href={site.phones[1].href} className="transition-colors hover:text-brand-red">
                    {site.phones[1].display}
                  </a>
                </div>
              </div>

              {/* Trust note */}
              <p className="flex items-start gap-2 rounded-2xl border border-line bg-white p-4 text-xs leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
                Every installation is tested, documented and supported with AMC options — NFPA / IS compliant.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
