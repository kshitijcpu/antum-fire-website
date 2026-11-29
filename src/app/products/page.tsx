import type { Metadata } from "next";

import PageBanner from "@/components/ui/PageBanner";
import ProductsExplorer from "@/components/products/ProductsExplorer";
import CtaBanner from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Products — Sprinkler Heads, Fire Pumps, Alarm Panels & Extinguishers",
  description:
    "Fire safety equipment we supply and install: sprinkler heads & valves, hydrants, fire pumps, pipes, alarm panels, extinguishers, hose reels, suppression cylinders and signage.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Fire Safety Products & Equipment | ANTUM Fire Solutions",
    description:
      "Certified, traceable fire protection hardware — supplied, installed and maintained by one team.",
  },
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Products"
        title="Certified equipment, one accountable supplier"
        description="Only approved, traceable hardware — supplied, installed and serviced by the same team. Request a quote for pricing."
        breadcrumb="Products"
      />
      <ProductsExplorer />
      <CtaBanner
        title="Need equipment pricing?"
        description="Share your BOQ or site requirements — we'll come back with an itemised, transparent quote."
      />
    </>
  );
}
