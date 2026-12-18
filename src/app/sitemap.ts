import type { MetadataRoute } from "next";
import { getSitemapEntries } from "@/lib/data";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { jobs, scholarships } = await getSitemapEntries();
  const fixed = ["", "/jobs", "/scholarships", "/hire", "/post-job"].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...fixed,
    ...jobs.map((j) => ({ url: `${SITE_URL}/jobs/${j.slug}`, lastModified: j.updatedAt, priority: 0.7 })),
    ...scholarships.map((s) => ({ url: `${SITE_URL}/scholarships/${s.slug}`, lastModified: s.updatedAt, priority: 0.7 })),
  ];
}
