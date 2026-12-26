import type { MetadataRoute } from "next";
import { PROMOTABLE_CORE_PATHS, PROMOTABLE_LEGAL_PATHS } from "@/config/launch-readiness";
import { NEWS_ARTICLES } from "@/content/agency";
import { getSiteUrl } from "@/lib/config/runtime";

const ORIGINS = ["haiti", "dominican-republic", "mexico", "united-states", "brazil", "chile"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const guidePaths = (["brazil", "chile"] as const).flatMap((destination) =>
    ORIGINS.filter((origin) => origin !== destination).map(
      (origin) => `/ht/travel/${destination}/from/${origin}`
    )
  );
  const paths = [
    ...PROMOTABLE_CORE_PATHS.map((path) => `/ht${path ? `/${path}` : ""}`),
    ...guidePaths,
    ...PROMOTABLE_LEGAL_PATHS.map((path) => `/ht/${path}`)
  ];
  const now = new Date();
  return [
    ...paths.map((path) => ({
      url: new URL(path, base).toString(),
      changeFrequency: "weekly" as const,
      lastModified: now,
      priority: path === "/ht" ? 1 : path.includes("/travel/") ? 0.9 : 0.8
    })),
    ...NEWS_ARTICLES.map((article) => ({
      url: new URL(`/ht/news/${article.slug}`, base).toString(),
      changeFrequency: "monthly" as const,
      lastModified: new Date(article.publishedAt),
      priority: 0.7
    }))
  ];
}
