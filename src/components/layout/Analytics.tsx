"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

/**
 * Google Analytics (GA4) hook.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID in .env.local / Vercel and the
 * tag loads automatically — and only if the visitor accepted cookies.
 *
 *   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 */
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const GA_ID =
  RAW_GA_ID && /^(G|UA|AW|GT)-[A-Z0-9-]+$/i.test(RAW_GA_ID) ? RAW_GA_ID : null;

const CONSENT_KEY = "antum-cookie-consent";

export default function Analytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const syncConsent = () => {
      try {
        setAllowed(localStorage.getItem(CONSENT_KEY) === "accepted");
      } catch {
        setAllowed(false);
      }
    };

    const id = setTimeout(syncConsent, 0);
    window.addEventListener("storage", syncConsent);
    window.addEventListener("antum-consent-change", syncConsent);
    return () => {
      clearTimeout(id);
      window.removeEventListener("storage", syncConsent);
      window.removeEventListener("antum-consent-change", syncConsent);
    };
  }, []);

  if (!GA_ID || !allowed) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
      />
      <Script id="ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(GA_ID)}, { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
