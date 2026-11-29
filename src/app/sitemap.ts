import type { MetadataRoute } from "next";

import { blogPosts, projects, services } from "@/config/data";
import { footerQuickLinks, site } from "@/config/site";

export const dynamic = "force-static";

const BASE = site.metadataBase.replace(/\/+$/, "");
const withSlash = (path: string) => (path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`);

/**
 * sitemap.xml — statically generated for all public routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = footerQuickLinks.map((l) => ({
    url: `${BASE}${withSlash(l.href)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: l.href === "/" ? 1 : 0.7,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${BASE}/projects/${p.slug}/`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}/`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes];
}
