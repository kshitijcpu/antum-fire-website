import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating Next.js DevTools ("N") badge in development
  devIndicators: false,
  poweredByHeader: false,
  // Static HTML export (`out/`) — upload directly to GoDaddy `public_html/`
  // (also compatible with Netlify, Vercel, Cloudflare Pages, and GitHub Pages).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
