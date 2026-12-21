import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import StatsStrip from "@/components/home/StatsStrip";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import IndustriesStrip from "@/components/home/IndustriesStrip";
import ClientMarquee from "@/components/home/ClientMarquee";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: {
    absolute: "Antum Fire Solution | Fire Safety Equipment & Services",
  },
  description:
    "Antum Fire Solution provides reliable fire safety equipment, professional installation and maintenance services. Protecting Lives. Preserving Futures.",
  alternates: { canonical: "https://www.antumfire.com/" },
  openGraph: {
    type: "website",
    url: "https://www.antumfire.com/",
    title: "Antum Fire Solution | Fire Safety Equipment & Services",
    description:
      "Antum Fire Solution provides reliable fire safety equipment, professional installation and maintenance services. Protecting Lives. Preserving Futures.",
    images: [
      {
        url: "https://www.antumfire.com/favicon.png",
        width: 512,
        height: 512,
        alt: "Antum Fire Solution",
      },
    ],
  },
};

/**
 * HOME PAGE
 * 1 Hero · 2 Stats · 3 About preview · 4 Client marquee · 5 Services
 * 6 Why choose us · 7 How we work · 8 Industries · 9 CTA banner · 10 FAQ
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
      <CtaBanner />
      <FaqSection />
    </>
  );
}
