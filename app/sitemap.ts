export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { cases, hubs } from "@/lib/cases";
const base = "https://awambaye.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, priority: 1 },
    ...hubs.map((h) => ({ url: `${base}/${h.id}/`, lastModified: now, priority: h.id === "data-analytics" ? 0.9 : 0.7 })),
    ...cases.map((c) => ({ url: `${base}/${c.hub}/${c.slug}/`, lastModified: now, priority: c.hub === "data-analytics" ? 0.8 : 0.5 })),
    { url: `${base}/resume/`, lastModified: now, priority: 0.9 },
    { url: `${base}/projects/`, lastModified: now, priority: 0.4 },
  ];
}
