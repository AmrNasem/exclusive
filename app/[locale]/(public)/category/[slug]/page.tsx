import ProductCard from "@/components/ui/product-card";
import { Link } from "@/i18n/navigation";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";
import { ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { jsonLdScript } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const data = await fetchHomePageData().catch(() => getFallbackHomePageData());
  const category = data.categories.find((item) => item.slug === slug);

  if (!category) {
    return createPageMetadata({
      locale,
      path: `/category/${slug}`,
      title: locale === "ar" ? "الفئة غير موجودة" : "Category Not Found",
      description:
        locale === "ar"
          ? "الفئة المطلوبة غير متاحة."
          : "The requested category is not available.",
    });
  }

  const title = locale === "ar" ? category.name_ar : category.name_en;
  return createPageMetadata({
    locale,
    path: `/category/${slug}`,
    title,
    description:
      locale === "ar"
        ? `تسوق منتجات ${title} المختارة على Exclusive.`
        : `Shop curated ${title} products at Exclusive.`,
  });
}

function getCategoryName(
  category: { name_en: string; name_ar: string },
  locale: "en" | "ar",
) {
  return locale === "ar" ? category.name_ar : category.name_en;
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const [data, locale] = await Promise.all([
    fetchHomePageData().catch(() => getFallbackHomePageData()),
    getLocale() as Promise<"en" | "ar">,
  ]);

  const category = data.categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const products = data.products.filter((product) => {
    const normalizedCategory = product.category_en.toLowerCase();
    const normalizedSlug = category.slug.toLowerCase();
    const normalizedName = category.name_en.toLowerCase();

    return (
      normalizedCategory === normalizedSlug ||
      normalizedCategory === normalizedName
    );
  });

  const pageTitle = getCategoryName(category, locale);
  const subtitle =
    locale === "ar"
      ? "استكشف المنتجات المتاحة في هذه الفئة."
      : "Explore the products available in this category.";

  return (
    <div className="container py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: locale === "ar" ? "الرئيسية" : "Home",
                item: `${SITE_URL}/${locale}`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: locale === "ar" ? "الفئات" : "Categories",
                item: `${SITE_URL}/${locale}/category`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: pageTitle,
                item: `${SITE_URL}/${locale}/category/${slug}`,
              },
            ],
          }),
        }}
      />
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-secondary">
            {locale === "ar" ? "الفئة" : "Category"}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm text-primary/70">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/category"
            className="inline-flex items-center gap-2 rounded-sm border border-[#E5E5E5] px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-secondary hover:text-secondary"
          >
            {locale === "ar" ? (
              <ArrowRight className="rotate-180" />
            ) : (
              <ArrowLeft />
            )}
            {locale === "ar" ? "كل الفئات" : "All categories"}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
          >
            {locale === "ar" ? "الرئيسية" : "Home"}
          </Link>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-md border border-[#E5E5E5] bg-[#F5F5F5] p-4 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
          <SlidersHorizontal className="size-4" />
          {locale === "ar" ? "تصفية" : "Filter options"}
        </div>
        <div className="flex items-center gap-2 text-sm text-primary/70">
          <span>{locale === "ar" ? "عرض" : "Showing"}</span>
          <span className="font-semibold text-primary">{products.length}</span>
          <span>{locale === "ar" ? "منتج" : "products"}</span>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-[#E5E5E5] bg-[#F5F5F5] p-10 text-center">
          <h2 className="text-xl font-semibold text-primary">
            {locale === "ar"
              ? "لا توجد منتجات في هذه الفئة"
              : "No products in this category yet"}
          </h2>
          <p className="mt-2 text-sm text-primary/70">
            {locale === "ar"
              ? "سيتم إضافة المنتجات قريبًا."
              : "Products will be added here soon."}
          </p>
        </div>
      )}
    </div>
  );
}
