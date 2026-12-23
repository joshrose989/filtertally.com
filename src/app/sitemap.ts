import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { MODELS } from "@/lib/catalog";
import { GUIDES, ROOM_SIZES, roomSizeSlug } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/models`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/guides`, changeFrequency: "weekly", priority: 0.8 },
    ...ROOM_SIZES.map((size) => ({
      url: `${base}/room-size/${roomSizeSlug(size)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...GUIDES.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...ARTICLES.map((article) => ({
      url: `${base}/guides/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...MODELS.map((model) => ({
      url: `${base}/models/${model.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
