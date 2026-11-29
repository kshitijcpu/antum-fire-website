# ANTUM Fire Solutions — Website

Multi-page marketing website for ANTUM Fire Solutions, configured for **static export** (`out/`) so it can be hosted effortlessly on **GoDaddy** (cPanel / `public_html/`) or any static/cloud host.

**Stack:** Next.js 16 (App Router, static export) · React 19 · Tailwind CSS v4 · Framer Motion · Lucide Icons · Lenis Smooth Scroll · TypeScript

---

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # builds static HTML/CSS/JS into the `out/` folder
npm run lint       # ESLint check
npx tsc --noEmit   # TypeScript type check
```

> Node 20+ recommended for building locally.

---

## Hosting on GoDaddy (cPanel / `public_html`)

1. **Update your company details** in `src/config/site.ts`:
   - Replace `[PHONE]`, `[EMAIL]`, `[ADDRESS]`, WhatsApp link, Google Maps link, and `metadataBase` (your real domain).
   - Optionally add your Formspree URL (`formspreeEndpoint`) or Web3Forms key (`web3formsKey`) so form submissions go directly to your email.
2. **Build the static website**:
   ```bash
   npm run build
   ```
   This generates a ready-to-upload **`out/`** folder containing static HTML, CSS, JS, images, PDFs, `404.html`, `sitemap.xml`, `robots.txt`, and `.htaccess`.
3. **Upload to GoDaddy**:
   - Log in to GoDaddy → **My Products** → **Web Hosting** → **Manage** → **cPanel Admin** → **File Manager**.
   - Open `public_html/` (or your addon domain folder).
   - Upload **all files and folders inside `out/`** (including the `.htaccess` file — make sure *Show Hidden Files* is enabled in cPanel File Manager settings).
   - Your website is live immediately with clean URLs, custom 404 handling, and browser caching.

---

## Project Structure

```text
├── public/
│   ├── .htaccess           # GoDaddy Apache 404 & asset caching rules
│   ├── brochures/          # Service brochure, certification pack & datasheet PDFs
│   ├── certificates/       # Compliance certificate PDFs
│   ├── images/             # Site photography
│   └── logo/               # Brand logos
├── src/
│   ├── app/                # Next.js App Router pages (all statically exported)
│   │   ├── about/ services/ products/ industries/ projects/
│   │   ├── contact/ certifications/ careers/ blog/ privacy/ terms/
│   │   ├── layout.tsx      # Fonts, SEO metadata, header, footer, modal, GA4
│   │   ├── sitemap.ts      # Static sitemap.xml generator
│   │   └── robots.ts       # Static robots.txt generator
│   ├── components/
│   │   ├── layout/         # Header, TopBar, Navbar, Footer, Preloader, Analytics…
│   │   ├── ui/             # Reusable UI primitives (Button, Lightbox, QuoteModal…)
│   │   ├── providers/      # QuoteModalProvider context
│   │   └── home/ services/ products/ projects/ contact/ blog/ careers/ …
│   ├── config/
│   │   ├── site.ts         # Central contact info, domain, nav links & form provider
│   │   └── data.ts         # Services, products, industries, projects, blog, FAQs
│   └── lib/
│       └── contact.ts      # Shared form validation & Formspree/Web3Forms delivery
├── next.config.ts          # Static export config (`output: "export"`, `trailingSlash: true`)
└── .env.example            # Optional environment variables
```

---

## Forms & Email Delivery

All enquiry forms (Contact page, Quote modal, Service callback sidebar, Product enquiry, Job application, and Footer newsletter) use **`src/lib/contact.ts`**:

- **Formspree:** Create a free form at [formspree.io](https://formspree.io) and set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` (or `formspreeEndpoint` in `src/config/site.ts`).
- **Web3Forms:** Or get a free access key at [web3forms.com](https://web3forms.com) and set `NEXT_PUBLIC_WEB3FORMS_KEY` in `.env.local` (or `web3formsKey` in `src/config/site.ts`).
- **Demo mode:** When neither key is set, forms validate inputs and show success states cleanly without errors so you can preview everything before launch.

---

## Pre-Launch Checklist

- [ ] Replace `[PHONE]`, `[EMAIL]`, `[ADDRESS]` and social URLs in `src/config/site.ts`
- [ ] Set your real domain in `src/config/site.ts` (`metadataBase`) or `.env.local` (`NEXT_PUBLIC_SITE_URL`)
- [ ] Configure `formspreeEndpoint` or `web3formsKey` for real email delivery
- [ ] Swap sample photography in `public/images/` and PDFs in `public/certificates/` & `public/brochures/`
- [ ] Review legal copy in `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`
- [ ] Optionally set `NEXT_PUBLIC_GA_MEASUREMENT_ID` for consent-gated Google Analytics
