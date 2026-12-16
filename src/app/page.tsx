import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import IndustriesStrip from "@/components/home/IndustriesStrip";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Testimonials from "@/components/home/Testimonials";
import ClientMarquee from "@/components/home/ClientMarquee";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "ANTUM Fire Solutions — Fire Fighting & Fire Protection Systems",
  description:
    "Design, installation, testing and maintenance of fire sprinkler, hydrant, alarm, gas suppression and extinguisher systems for industries across India. Request a quote.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "ANTUM Fire Solutions — Protecting Lives. Preserving Futures.",
    description:
      "End-to-end fire protection: survey, design, installation, commissioning and scheduled maintenance for factories, warehouses, power plants, oil & gas and more.",
  },
};

/**
 * HOME PAGE
 * 1 Hero · 2 Stats · 3 About preview · 4 Client marquee · 5 Services
 * 6 Why choose us · 7 How we work · 8 Industries · 9 Featured projects
 * 10 Testimonials · 11 CTA banner · 12 FAQ
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <AboutPreview />
      <ClientMarquee />
      <ServicesSection />
      <WhyChooseUs />
      <ProcessTimeline />
      <IndustriesStrip />
      <FeaturedProjects />
      <Testimonials />
      <CtaBanner />
      <FaqSection />
    </>
  );
}
