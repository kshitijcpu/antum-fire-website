import type { Metadata } from "next";

import PageBanner from "@/components/ui/PageBanner";
import ServicesIndex from "@/components/services/ServicesIndex";

export const metadata: Metadata = {
  title: "Services — Fire Sprinkler, Hydrant, Alarm & Suppression Systems",
  description:
    "12 fire protection services: sprinklers, hydrants, fire pumps, alarm & detection, gas/foam/water-mist suppression, extinguishers, audits, AMC and design consultancy.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Fire Protection Services | ANTUM Fire Solutions",
    description:
      "Design, installation, testing and maintenance of every major fire protection system — NFPA and IS compliant.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our services"
        title="Fire protection services, end to end"
        description="One team for survey, design, installation, commissioning, approvals and year-round maintenance."
        breadcrumb="Services"
      />
      <ServicesIndex />
    </>
  );
}
