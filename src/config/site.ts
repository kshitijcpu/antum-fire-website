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

const MAP_QUERY = "The Edge, Behind ICICI Bank, Palghar West, Maharashtra 401404";

export const site = {
  name: "ANTUM Fire Solutions",
  shortName: "ANTUM",
  tagline: "Protecting Lives. Preserving Futures.",
  description:
    "ANTUM Fire Solutions designs, installs, tests and maintains fire fighting and fire protection systems for factories, warehouses, power plants, oil & gas, pharma, commercial and residential buildings.",

  /* ── Contact Details ───────────────────────────────────────── */
  phone: "+91 9759001116",
  phoneHref: "tel:+919759001116",
  secondaryPhone: "+91 9759001119",
  secondaryPhoneHref: "tel:+919759001119",
  phones: [
    { display: "+91 9759001116", href: "tel:+919759001116" },
    { display: "+91 9759001119", href: "tel:+919759001119" },
  ],
  email: "info@antumfire.com",
  emailHref: "mailto:info@antumfire.com",
  secondaryEmail: "antumfire@gmail.com",
  secondaryEmailHref: "mailto:antumfire@gmail.com",
  emails: [
    { display: "antumfire@gmail.com", href: "mailto:antumfire@gmail.com" },
    { display: "info@antumfire.com", href: "mailto:info@antumfire.com" },
  ],
  address: "206, The Edge, Behind ICICI Bank, Palghar (W), Maharashtra - 401404",
  hours: "Mon – Sat · 9:00 AM – 6:00 PM",
  whatsappHref: "https://wa.me/919759001116",
  mapQuery: MAP_QUERY,
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
  mapEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`,

  /* ── SEO & Hosting ─────────────────────────────────────────── */
  metadataBase: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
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
export const footerQuickLinks = [...navLinks] as const;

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
] as const;

export type SocialIcon = (typeof socials)[number]["icon"];
