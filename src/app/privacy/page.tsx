import type { Metadata } from "next";

import { site } from "@/config/site";
import PageBanner from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import CtaBanner from "@/components/ui/CtaBanner";
import { LegalSection } from "@/components/ui/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ANTUM Fire Solutions collects, uses and protects information submitted through this website — including cookies, analytics and your choices.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description="Plain-English summary of what we collect, why, and the choices you have."
        breadcrumb="Privacy Policy"
      />

      <section className="py-14 sm:py-18">
        <Reveal className="mx-auto max-w-3xl px-4 sm:px-6">
          <LegalSection heading="1. Who we are">
            <p>
              {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) designs, installs
              and maintains fire protection systems. This policy explains how we handle personal
              information collected through{" "}
              <strong className="text-navy">{site.metadataBase}</strong>.
            </p>
          </LegalSection>

          <LegalSection heading="2. Information we collect">
            <p>
              <strong className="text-navy">Information you give us:</strong> name, phone, email,
              company, service interest and any message or files you submit through our enquiry or
              quote forms.
            </p>
            <p>
              <strong className="text-navy">Information collected automatically:</strong> basic
              usage data via cookies and analytics (only if you accept), such as pages visited and
              device type, to improve the site.
            </p>
          </LegalSection>

          <LegalSection heading="3. How we use your information">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>To respond to enquiries and send quotes you requested</li>
              <li>To schedule site visits and deliver services you engage us for</li>
              <li>To improve the website and understand what content is useful</li>
              <li>To meet legal and safety-recordkeeping obligations</li>
            </ul>
          </LegalSection>

          <LegalSection heading="4. Cookies & analytics">
            <p>
              We use strictly necessary cookies for site function and, with your consent,
              analytics cookies (Google Analytics) to measure traffic. You can decline analytics
              in the cookie notice at any time, or clear cookies via your browser settings.
            </p>
          </LegalSection>

          <LegalSection heading="5. Sharing & retention">
            <p>
              We do not sell your data. We share it only with service providers needed to deliver
              your request (e.g. email delivery), or where required by law. Enquiry data is kept
              only as long as needed for the conversation and applicable record periods.
            </p>
          </LegalSection>

          <LegalSection heading="6. Your rights">
            <p>
              You may request access, correction or deletion of your personal data, or withdraw
              marketing consent, by emailing{" "}
              <a href={site.emailHref} className="font-semibold text-navy hover:text-brand-red">
                {site.email}
              </a>
              . We respond within a reasonable period, typically 30 days.
            </p>
          </LegalSection>

          <LegalSection heading="7. Security & children">
            <p>
              We use reasonable technical and organisational measures to protect submitted data.
              This website is directed at business contacts and is not intended for children under
              13.
            </p>
          </LegalSection>

          <LegalSection heading="8. Contact">
            <p>
              Questions about this policy:{" "}
              <a href={site.emailHref} className="font-semibold text-navy hover:text-brand-red">
                {site.email}
              </a>{" "}
              · <strong className="text-navy">{site.address}</strong> ·{" "}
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
