import Link from "next/link";

import { homeFaqs } from "@/config/data";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";

/** HOME · 12 — FAQ accordion (installation, certification, maintenance, cost). */
export default function FaqSection() {
  return (
    <section className="bg-offwhite py-20 sm:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="faq-heading"
            eyebrow="FAQ"
            title="Questions we hear before every project"
            description="Straight answers on timelines, approvals, standards and cost."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Accordion items={homeFaqs.map((f) => ({ question: f.q, answer: f.a }))} />
        </Reveal>

        <Reveal delay={0.15} className="mt-8 text-center text-sm text-muted">
          Still have a question?{" "}
          <Link href="/contact" className="font-semibold text-brand-red underline-offset-2 hover:underline">
            Ask our engineers →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
