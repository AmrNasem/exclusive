import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/en/login",
        "/ar/login",
        "/en/sign-up",
        "/ar/sign-up",
        "/en/cart",
        "/ar/cart",
        "/en/checkout",
        "/ar/checkout",
        "/en/wishlist",
        "/ar/wishlist",
        "/en/account",
        "/ar/account",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
