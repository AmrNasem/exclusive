import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
  "https://exclusive-task.vercel.app";

function localizedPath(locale: Locale, path: string) {
  const normalizedPath = path === "/" ? "" : `/${path.replace(/^\/+/, "")}`;
  return `/${locale}${normalizedPath}`;
}

export function createPageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const canonicalPath = localizedPath(locale, path);
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const metadataTitle = `${title} | Exclusive`;
  const openGraphLocale = locale === "ar" ? "ar_AR" : "en_US";
  const alternateLocale = locale === "ar" ? "en_US" : "ar_AR";

  return {
    title: metadataTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}${localizedPath("en", path)}`,
        ar: `${SITE_URL}${localizedPath("ar", path)}`,
        "x-default": `${SITE_URL}${localizedPath("en", path)}`,
      },
    },
    openGraph: {
      title: metadataTitle,
      description,
      url: canonicalUrl,
      siteName: "Exclusive",
      locale: openGraphLocale,
      alternateLocale,
      type: "website",
      ...(image
        ? { images: [{ url: image, alt: title }] }
        : { images: [{ url: "/images/logo.png", alt: title }] }),
    },
    twitter: {
      card: "summary",
      title: metadataTitle,
      description,
      ...(image
        ? { images: [image] }
        : { images: [{ url: "/images/logo.png" }] }),
    },
  };
}
