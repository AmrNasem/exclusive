import { getLocale, getTranslations } from "next-intl/server";
import Link from "next/link"

async function ContactBreadCrumb() {
    const t = await getTranslations("contact");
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
            {t("contact")}
          </li>
        </ol>
      </nav>
  )
}

export default ContactBreadCrumb