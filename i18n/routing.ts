import { defineRouting } from "next-intl/routing";

export type Locale = "en" | "ar";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
});
