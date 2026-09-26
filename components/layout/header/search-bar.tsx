"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

function SearchBar() {
  const t = useTranslations("common");

  return (
    <label className="h-10 items-center gap-2 rounded bg-[#f5f5f5] px-3 text-[#7d7d7d] flex">
      <input
        type="text"
        aria-label={t("searchLabel")}
        placeholder={t("searchPlaceholder")}
        className="w-full bg-transparent text-sm text-[#202c46] placeholder:text-[#7d7d7d] focus:outline-none"
      />
      <Search className="size-4 text-primary" />
    </label>
  );
}

export default SearchBar;
