import { Locale } from "@/i18n/routing";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import translate from "translate";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function englishToArabic(text: string) {
  return translate(text, {
    from: "en",
    to: "ar",
  });
}

export function toPositiveInteger(value: number): number | null {
  if (!Number.isSafeInteger(value) || value <= 0) {
    return null;
  }

  return value;
}

export function formatPrice(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function getImageSource(image: string): string | null {
  if (image.startsWith("/")) {
    return image;
  }

  try {
    const url = new URL(image);
    const allowedHosts = [
      "cdn.dummyjson.com",
      "dummyjson.com",
      "fakestoreapi.com",
    ];

    return url.protocol === "https:" && allowedHosts.includes(url.hostname)
      ? image
      : null;
  } catch {
    return null;
  }
}
