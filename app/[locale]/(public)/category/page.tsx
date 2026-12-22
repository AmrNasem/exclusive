import { Link } from "@/i18n/navigation";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";
import { ArrowRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    locale,
    path: "/category",
    title: locale === "ar" ? "الفئات" : "Categories",
    description:
      locale === "ar"
        ? "تصفح جميع فئات المنتجات المتاحة على Exclusive."
        : "Browse every product category available at Exclusive.",
  });
}

function getCategoryName(
  category: { name_en: string; name_ar: string },
  locale: "en" | "ar",
) {
  return locale === "ar" ? category.name_ar : category.name_en;
}

export default async function CategoryIndexPage() {
  const [data, locale] = await Promise.all([
    fetchHomePageData().catch(() => getFallbackHomePageData()),
    getLocale() as Promise<"en" | "ar">,
  ]);

  const pageTitle = locale === "ar" ? "الفئات" : "Categories";

  return (
    <div className="container py-10 md:py-14">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-secondary">
            {locale === "ar" ? "تصفح" : "Browse"}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">
            {pageTitle}
          </h1>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary"
        >
          {locale === "ar" ? "العودة إلى الرئيسية" : "Back to home"}
          <ArrowRight className={locale === "ar" ? "rotate-180" : ""} />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.categories.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="group rounded-md border border-[#E5E5E5] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:shadow-sm"
          >
            <div
              className={`mb-4 inline-flex rounded-full px-3 py-2 text-sm font-medium ${category.accent || "bg-[#F5F5F5] text-primary"}`}
            >
              {getCategoryName(category, locale)}
            </div>
            <h2 className="text-xl font-semibold text-primary">
              {getCategoryName(category, locale)}
            </h2>
            <p className="mt-3 text-sm text-primary/70">
              {locale === "ar"
                ? "استعرض المنتجات المتاحة في هذه الفئة."
                : "Explore the products available in this category."}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-secondary">
              {locale === "ar" ? "تصفح الآن" : "Shop now"}
              <ArrowRight className={locale === "ar" ? "rotate-180" : ""} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
