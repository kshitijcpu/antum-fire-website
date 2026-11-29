import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export const dynamic = "force-static";

const BASE = site.metadataBase.replace(/\/+$/, "");

/** robots.txt — allow all crawlers, point them at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
