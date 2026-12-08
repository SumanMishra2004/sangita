import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { researchAreas } from "@/data/research";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/research",
    "/publications",
    "/teaching",
    "/projects",
    "/contact",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const areaRoutes = researchAreas.map((area) => ({
    url: `${siteConfig.url}/research/${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...areaRoutes];
}
