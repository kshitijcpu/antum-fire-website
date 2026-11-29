/**
 * ─────────────────────────────────────────────────────────────
 *  ANTUM Fire Solutions — Central Site Configuration
 *
 *  Update your company contact details, domain, and form
 *  endpoint here once — changes apply across the entire site.
 * ─────────────────────────────────────────────────────────────
 */

function normalizeSiteUrl(value?: string): string {
  const trimmed = value?.trim();
  if (!trimmed) return "https://www.example.com";
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "https://www.example.com";
    }
    return parsed.origin;
  } catch {
    return "https://www.example.com";
  }
}

export const site = {
  name: "ANTUM Fire Solutions",
  shortName: "ANTUM",
  tagline: "Design · Install · Test · Maintain",
  description:
    "ANTUM Fire Solutions designs, installs, tests and maintains fire fighting and fire protection systems for factories, warehouses, power plants, oil & gas, pharma, commercial and residential buildings.",

  /* ── Contact Details (replace with your real business info) ── */
  phone: "[PHONE]",
  phoneHref: "tel:+910000000000",
  email: "[EMAIL]",
  emailHref: "mailto:hello@example.com",
  address: "[ADDRESS]",
  hours: "Mon – Sat · 9:00 AM – 6:00 PM",
  whatsappHref: "https://wa.me/910000000000",
  mapHref: "https://www.google.com/maps",

  /* ── SEO & Hosting ─────────────────────────────────────────── */
  metadataBase: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  /**
   * Optional: paste your Formspree URL here (or set NEXT_PUBLIC_FORMSPREE_ENDPOINT
   * in .env.local) so enquiries deliver straight to your email on GoDaddy.
   */
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "",
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || "",
} as const;

/** Primary navigation (navbar + mobile drawer). */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Industries & Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

/** Extra routes surfaced in the footer. */
export const footerQuickLinks = [
  ...navLinks,
  { label: "Certifications", href: "/certifications" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
] as const;

/** Service lines shown in the footer. */
export const footerServices = [
  { label: "Fire Alarm & Detection", href: "/services/fire-alarm-detection" },
  { label: "Automatic Sprinkler Systems", href: "/services/fire-sprinkler-systems" },
  { label: "Hydrant & Hose Reel Systems", href: "/services/fire-hydrant-systems" },
  { label: "Fire Extinguishers & Cabinets", href: "/services/fire-extinguishers" },
  { label: "Gas & Foam Suppression", href: "/services/gas-suppression" },
  { label: "AMC & Annual Maintenance", href: "/services/annual-maintenance-contracts" },
] as const;

/** Social profiles — replace with your real profile URLs. */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com", icon: "youtube" },
] as const;

export type SocialIcon = (typeof socials)[number]["icon"];
