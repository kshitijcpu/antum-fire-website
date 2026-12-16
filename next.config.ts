import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the floating Next.js DevTools ("N") badge in development
  devIndicators: false,
  poweredByHeader: false,
  // Node.js / Vercel deployment (required for `/api/contact/` Route Handler)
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
