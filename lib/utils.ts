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
