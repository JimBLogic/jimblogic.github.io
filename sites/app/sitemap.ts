import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/portfolio-origin";

export const dynamic = "force-static";

const lastModified = new Date("2026-12-07T00:00:00.000Z");
const cdlLastModified = new Date("2026-12-30T00:00:00.000Z");
const homeLastModified = new Date("2026-12-30T00:00:00.000Z");
const abcmLastModified = new Date("2026-12-10T00:00:00.000Z");
const privacyLastModified = new Date("2026-12-30T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: homeLastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/certifications/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/labs/cyberdailylog/`,
      lastModified: cdlLastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/labs/austrian-monitor/`,
      lastModified: abcmLastModified,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    { url: `${siteUrl}/privacy/`, lastModified: privacyLastModified, changeFrequency: "yearly", priority: 0.4 },
  ];
}
