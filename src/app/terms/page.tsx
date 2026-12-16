import type { Metadata } from "next";

import { site } from "@/config/site";
import PageBanner from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import CtaBanner from "@/components/ui/CtaBanner";
import { LegalSection } from "@/components/ui/Legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of website use and general engagement terms for ANTUM Fire Solutions services, quotations and maintenance contracts.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Website use terms and the general rules that govern our quotations and engagements."
        breadcrumb="Terms & Conditions"
      />

      <section className="py-14 sm:py-18">
        <Reveal className="mx-auto max-w-3xl px-4 sm:px-6">
          <LegalSection heading="1. Acceptance of terms">
            <p>
              By accessing this website you agree to these terms. If you do not agree, please do
              not use the site. Continued use after updates constitutes acceptance of the revised
              terms.
            </p>
          </LegalSection>

          <LegalSection heading="2. Website content">
            <p>
              Content is provided for general information about our services. While we strive for
              accuracy, descriptions, specifications and standards references are indicative and
              do not constitute a binding offer. Fire protection scope is always confirmed
              through a signed quotation or contract.
            </p>
          </LegalSection>

          <LegalSection heading="3. Quotations & engagements">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Website forms and &ldquo;Request a Quote&rdquo; submissions are enquiries, not orders.</li>
              <li>Binding scope, price and timeline exist only in a written quotation accepted by both parties.</li>
              <li>Prices exclude taxes and third-party approval fees unless stated otherwise.</li>
              <li>Schedule commitments depend on site access, approvals and material availability.</li>
            </ul>
          </LegalSection>

          <LegalSection heading="4. Standards & responsibilities">
            <p>
              Systems are designed and installed to the standards named in the accepted quotation
              (e.g. NFPA / IS / local norms). Client responsibilities — power supply, access,
              storage conditions and timely approvals — are specified in the project contract.
            </p>
          </LegalSection>

          <LegalSection heading="5. Maintenance & testing">
            <p>
              AMC performance is governed by the agreed plan&rsquo;s visit frequency and SLA.
              System reliability depends on scheduled maintenance; damage caused by third-party
              interference, unauthorised modifications or force majeure is outside our liability.
            </p>
          </LegalSection>

          <LegalSection heading="6. Intellectual property">
            <p>
              Site design, logos, text and drawings remain the property of {site.name} or
              their respective owners. Project drawings handed to clients may be used for the
              client&rsquo;s own operations but not resold or republished without permission.
            </p>
          </LegalSection>

          <LegalSection heading="7. Limitation of liability">
            <p>
              To the maximum extent permitted by law, liability arising from website use is limited
              to the value of the relevant engagement. Nothing in these terms excludes liability
              that cannot be excluded by applicable law.
            </p>
          </LegalSection>

          <LegalSection heading="8. Governing law & contact">
            <p>
              These terms are governed by the laws of India. Questions:{" "}
              <a href={site.emailHref} className="font-semibold text-navy hover:text-brand-red">
                {site.email}
              </a>{" "}
              ·{" "}
              <a href={site.phones[0].href} className="font-semibold text-navy hover:text-brand-red">
                {site.phones[0].display}
              </a>{" "}
              /{" "}
              <a href={site.phones[1].href} className="font-semibold text-navy hover:text-brand-red">
                {site.phones[1].display}
              </a>
            </p>
          </LegalSection>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}
