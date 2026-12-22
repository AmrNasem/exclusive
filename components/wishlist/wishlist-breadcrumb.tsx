import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "use-intl";

function WishlistBreadCrumb() {
  const locale = useLocale();
  const t = useTranslations("commerce");

  return (
    <nav
      aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}
      className="mb-8 text-sm text-primary/55"
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="transition-colors hover:text-primary">
            {locale === "ar" ? "الرئيسية" : "Home"}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-primary">
          {t("wishlist")}
        </li>
      </ol>
    </nav>
  );
}

export default WishlistBreadCrumb;
