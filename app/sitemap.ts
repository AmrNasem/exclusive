import type { MetadataRoute } from "next";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await fetchHomePageData(false).catch(() =>
    getFallbackHomePageData(),
  );
  const locales = ["en", "ar"] as const;
  const publicPaths = ["", "/about", "/contact", "/category"] as const;
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of publicPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified,
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.8,
      });
    }

    for (const category of data.categories) {
      entries.push({
        url: `${SITE_URL}/${locale}/category/${category.slug}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const product of data.products) {
      entries.push({
        url: `${SITE_URL}/${locale}/product/${product.id}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
