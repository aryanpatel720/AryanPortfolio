import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: new URL("/", site.url).href, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: new URL("/resume", site.url).href, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: new URL(site.resume, site.url).href, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
