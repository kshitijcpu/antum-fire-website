import { clientLogos } from "@/config/data";
import Marquee from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

/** HOME · 10 — Infinite client-logo marquee (greyscale → colour on hover). */
export default function ClientMarquee() {
  return (
    <section className="border-y border-line py-12 sm:py-14" aria-label="Clients we work with">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="mb-8 text-center text-xs font-semibold tracking-[0.22em] text-muted uppercase">
            Trusted across 25+ industries
          </p>
        </Reveal>
        <Marquee items={clientLogos} speed={34} />
      </div>
    </section>
  );
}
