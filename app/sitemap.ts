import type { MetadataRoute } from "next";
import { programs } from "@/content/programs";
import { site } from "@/content/site";

const lastModified = "2026-12-05";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/programs", "/platform", "/colleges", "/training-partners", "/about", "/contact"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.8,
    })),
    ...programs.map((p) => ({
      url: `${site.url}/programs/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
