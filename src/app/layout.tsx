import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

import { site, socials } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import FloatingActions from "@/components/layout/FloatingActions";
import Preloader from "@/components/layout/Preloader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CookieNotice from "@/components/layout/CookieNotice";
import Analytics from "@/components/layout/Analytics";

/* ── JSON-LD: Organization / LocalBusiness schema (SEO) ─────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.metadataBase,
  telephone: site.phones.map((p) => p.display),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "206, The Edge, Behind ICICI Bank",
    addressLocality: "Palghar (W)",
    addressRegion: "Maharashtra",
    postalCode: "401404",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 09:00-18:00",
  areaServed: "IN",
  sameAs: socials.map((s) => s.href),
};

/* ── Typography: Poppins for headings, Inter for body ───────── */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

/* ── Global SEO defaults (per-page metadata overrides these) ── */
export const metadata: Metadata = {
  metadataBase: new URL(site.metadataBase),
  title: {
    default: `${site.name} — Fire Fighting & Fire Protection Systems`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "fire protection systems",
    "fire fighting systems",
    "fire alarm installation",
    "sprinkler system",
    "fire safety maintenance",
    "industrial fire protection",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Fire Fighting & Fire Protection Systems`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14214D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white">
        {/* Hide the preloader before first paint when this session already
            saw it (runs before any content renders) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('antum-preloaded')==='1')document.documentElement.classList.add('preloaded')}catch(e){}",
          }}
        />
        {/* Organization / LocalBusiness structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {/*
          MotionConfig(reducedMotion="user") makes every Framer Motion
          animation on the site respect the OS reduced-motion setting.
        */}
        <MotionConfig reducedMotion="user">
          {/* Brand preloader (once per session) + Lenis smooth scrolling */}
          <Preloader />
          <SmoothScroll />

          {/* Brand gradient scroll progress bar (very top of viewport) */}
          <ScrollProgress />

          {/* Sticky top bar + navbar */}
          <Header />

          {/* Route content (wrapped in a fade/slide transition by template.tsx) */}
          <main className="flex-1">{children}</main>

          {/* Global footer */}
          <Footer />

          {/* Floating WhatsApp + Call buttons */}
          <FloatingActions />

          {/* Cookie notice + GA4 (consent-gated) */}
          <CookieNotice />
          <Analytics />
        </MotionConfig>
      </body>
    </html>
  );
}
