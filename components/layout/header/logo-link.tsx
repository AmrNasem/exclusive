"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

function LogoLink() {
  const t = useTranslations("common");

  return (
    <Link
      href="/"
      className="text-2xl font-bold tracking-[0.5px] text-primary font-inter"
      aria-label={t("brandHome")}
    >
      Exclusive
    </Link>
  );
}

export default LogoLink;
