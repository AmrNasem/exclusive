import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

async function NotFoundBreadCrumb() {
  const t = await getTranslations("notFound");
  const locale = await getLocale();

  return (
    <nav
      aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}
      className="container mt-10 text-sm text-primary/55"
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="transition-colors hover:text-primary">
            {locale === "ar" ? "الرئيسية" : "Home"}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-primary">
          {t("notFound")}
        </li>
      </ol>
    </nav>
  );
}

export default NotFoundBreadCrumb;
