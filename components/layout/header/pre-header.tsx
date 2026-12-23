"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

function getLocalizedPath(nextLocale: string, currentPath: string) {
  const strippedPath = currentPath.replace(/^\/(en|ar)/, "") || "/";
  const normalizedPath = strippedPath === "/" ? "" : strippedPath;

  return `/${nextLocale}${normalizedPath}`;
}

function PreHeader() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();

  const handleLocaleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;
    const nextPath = getLocalizedPath(nextLocale, pathname);

    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    window.location.assign(nextPath);
  };

  return (
    <div className="bg-black text-white">
      <div className="flex sh-12 py-1 min-h-12 container items-center justify-between gap-4">
        <div className="flex flex-1 items-center justify-center gap-2 text-center sm:gap-4">
          <p className="text-[12px] font-normal leading-5 text-white sm:text-[14px]">
            {t("promo")}
          </p>
          <button className="text-nowrap text-[12px] font-semibold underline underline-offset-2 sm:text-[14px]">
            {t("shopNow")}
          </button>
        </div>

        <select
          value={locale}
          onChange={handleLocaleChange}
          className="inline-flex items-center gap-1 bg-black text-[12px] font-medium text-white sm:text-[14px]"
          aria-label="Select language"
        >
          <option value="en" className="text-footer-text">
            {t("lang-switch.en")}
          </option>
          <option value="ar" className="text-footer-text">
            {t("lang-switch.ar")}
          </option>
        </select>
      </div>
    </div>
  );
}

export default PreHeader;
