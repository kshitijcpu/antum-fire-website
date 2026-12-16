import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Truck, type LucideIcon } from "lucide-react";

import { contactNextSteps, serviceInterestOptions } from "@/config/data";
import { site } from "@/config/site";
import PageBanner from "@/components/ui/PageBanner";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — Request a Quote | ANTUM Fire Solutions",
  description:
    "Call +91 9759001116 or +91 9759001119, email antumfire@gmail.com or info@antumfire.com, or request a quote. Share your requirements and receive a transparent proposal from our fire-safety engineers.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact ANTUM Fire Solutions",
    description: "Request a quote and connect with our fire-safety engineering team.",
  },
};

type ContactCard = {
  icon: LucideIcon;
  label: string;
  value?: string;
  href: string | null;
  links?: ReadonlyArray<{ display: string; href: string }>;
  note: string;
};

const contactCards: ContactCard[] = [
  {
    icon: Phone,
    label: "Phone",
    links: site.phones,
    href: null,
    note: "Mon–Sat, 9 AM – 6 PM",
  },
  {
    icon: Mail,
    label: "Email",
    links: site.emails,
    href: null,
    note: "Replies within 1 business hour",
  },
  {
    icon: MapPin,
    label: "Address",
    value: site.address,
    href: site.mapHref,
    note: "Head office",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: site.hours,
    href: null,
    note: "Monday to Saturday",
  },
  {
    icon: Truck,
    label: "Service Coverage",
    value: "Pan-India, 25+ cities",
    href: null,
    note: "Site visits nationwide",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact us"
        title="Let’s make your site safer"
        description="Request a quote and speak directly with a fire-safety engineer — not a call centre."
        breadcrumb="Contact Us"
      />

      {/* ── Two-column: contact cards + form ─────────────── */}
      <section className="py-16 sm:py-20" aria-label="Contact details and enquiry form">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-8">
          {/* Contact cards */}
          <div>
            <Reveal>
              <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-brand-red uppercase">
                Reach us directly
              </p>
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Talk to a fire-safety engineer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Every enquiry is answered by someone who has actually installed systems — not a
                script. Or skip the form and call us.
              </p>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.08}>
              {contactCards.map(({ icon: Icon, label, value, href, links, note }) => {
                const content = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-offwhite text-brand-red transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-red group-hover:to-brand-orange group-hover:text-white">
                      <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-muted uppercase">
                        {label}
                      </span>
                      {links ? (
                        <span className="mt-0.5 flex flex-col gap-0.5">
                          {links.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              className="block break-all text-sm font-bold text-navy transition-colors hover:text-brand-red"
                            >
                              {item.display}
                            </a>
                          ))}
                        </span>
                      ) : (
                        <span className="mt-0.5 block text-sm font-bold text-navy group-hover:text-brand-red">
                          {value}
                        </span>
                      )}
                      <span className="mt-0.5 block text-xs text-muted">{note}</span>
                    </span>
                  </>
                );

                const cls =
                  "group flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-soft";

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`${cls} sm:col-span-2`}
                    title={`Open ${label}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={label} className={cls}>
                    {content}
                  </div>
                );
              })}
            </RevealGroup>

            {/* Interested services hint */}
            <Reveal delay={0.1} className="mt-6 rounded-2xl border border-line bg-offwhite p-5">
              <p className="text-xs font-bold text-navy uppercase">We commonly help with</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {serviceInterestOptions.slice(0, 8).map((s) => (
                  <span key={s} className="rounded-full bg-white px-2.5 py-1 text-[0.65rem] font-medium text-muted">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* ── What happens next ────────────────────────────── */}
      <section className="bg-offwhite py-14" aria-label="What happens next">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="mb-8 text-center text-xs font-semibold tracking-[0.2em] text-brand-red uppercase">
              What happens next?
            </p>
          </Reveal>
          <RevealGroup className="grid gap-6 md:grid-cols-3" stagger={0.12}>
            {contactNextSteps.map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-line bg-white p-6 text-center shadow-card">
                <span className="gradient-line absolute -top-3 left-1/2 flex size-8 -translate-x-1/2 items-center justify-center rounded-full text-[0.7rem] font-bold text-white">
                  {s.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Map + address overlay ────────────────────────── */}
      <section className="relative" aria-label="Office location map">
        <div className="relative h-[380px] w-full sm:h-[440px]">
          {/* Live Google Maps embed for head office in Palghar (W) */}
          <iframe
            title="ANTUM Fire Solutions location on Google Maps"
            src={site.mapEmbedSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* Styled address card overlay */}
          <div className="pointer-events-auto absolute bottom-5 left-1/2 w-[min(22rem,90%)] -translate-x-1/2 rounded-2xl border border-line bg-white/95 p-5 shadow-soft backdrop-blur sm:bottom-8 sm:left-8 sm:translate-x-0">
            <p className="text-xs font-semibold tracking-[0.15em] text-brand-red uppercase">
              Head office
            </p>
            <p className="mt-2 flex items-start gap-2.5 text-sm text-navy">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              {site.address}
            </p>
            <div className="mt-2 flex items-start gap-2.5 text-sm text-muted">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="font-semibold text-navy hover:text-brand-red">
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
            <a
              href={site.mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-xs font-bold text-brand-red hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
