import ProductCard from "@/components/ui/product-card";
import { Link } from "@/i18n/navigation";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import Delivery from "@/components/icons/pros/delivery";
import ReturnDelivery from "@/components/icons/product-page/return";
import AddToCart from "@/components/product/add-to-cart";
import ToggleWishlist from "@/components/product/toggle-wishlist";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { jsonLdScript } from "@/lib/structured-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const data = await fetchHomePageData().catch(() => getFallbackHomePageData());
  const product = data.products.find((item) => item.id === id);

  if (!product) {
    return createPageMetadata({
      locale,
      path: `/product/${id}`,
      title: locale === "ar" ? "المنتج غير موجود" : "Product Not Found",
      description:
        locale === "ar"
          ? "المنتج المطلوب غير متاح."
          : "The requested product is not available.",
    });
  }

  return createPageMetadata({
    locale,
    path: `/product/${id}`,
    title: product[`title_${locale}`],
    description: product[`description_${locale}`],
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;
  const [data, locale, t] = await Promise.all([
    fetchHomePageData().catch(() => getFallbackHomePageData()),
    getLocale() as Promise<"en" | "ar">,
    getTranslations("productPage"),
  ]);

  const product = data.products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }
  const relatedProducts = data.products
    .filter(
      (item) =>
        item[`category_${locale}`] === product[`category_${locale}`] &&
        item.id !== product.id,
    )
    .slice(0, 4);

  const productTitle = product[`title_${locale}`];
  const description = product[`description_${locale}`];

  return (
    <div className="container py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            {
              "@context": "https://schema.org",
              "@type": "Product",
              name: productTitle,
              image: [product.image],
              description,
              sku: product.id,
              offers: {
                "@type": "Offer",
                url: `${SITE_URL}/${locale}/product/${id}`,
                priceCurrency: "USD",
                price: product.price,
                ...(product.stock !== undefined
                  ? {
                      availability:
                        product.stock > 0
                          ? "https://schema.org/InStock"
                          : "https://schema.org/OutOfStock",
                    }
                  : {}),
              },
            },
            {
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
                  name: product[`category_${locale}`],
                  item: `${SITE_URL}/${locale}/category/${product.category_en}`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: productTitle,
                  item: `${SITE_URL}/${locale}/product/${id}`,
                },
              ],
            },
          ]),
        }}
      />

      <div className="mb-6 flex items-center gap-2 text-sm text-primary/70">
        <Link href="/" className="hover:text-secondary">
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <span>/</span>
        <Link
          href={`/category/${product[`category_en`]}`}
          className="hover:text-secondary"
        >
          {product[`category_${locale}`]}
        </Link>
        <span>/</span>
        <span className="text-primary">{productTitle}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-md border border-[#E5E5E5] p-4 md:p-6">
          <div className="relative h-105 w-full overflow-hidden rounded-md bg-white">
            <Image
              src={product.image}
              alt={productTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-4"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="mt-2 text-2xl font-semibold text-primary">
              {productTitle}
            </h1>
          </div>
          <div className="flex gap-2 items-center">
            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  fill="currentColor"
                  className={cn(
                    "size-4",
                    index < Math.round(product.rating.rate)
                      ? "text-star-active"
                      : "text-star-inactive",
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-primary/50">
              ({product.rating.count} {t("reviews")})
            </span>
            {!!product.stock && (
              <div className="flex gap-2 items-center">
                <span className="text-primary/50">|</span>
                <span className="text-button-green text-sm">
                  {product.stock ? t("inStock") : t("outOfStock")}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl text-primary">${product.price}</span>
            {product.oldPrice ? (
              <span className="text-lg text-primary/40 line-through">
                ${product.oldPrice}
              </span>
            ) : null}
          </div>

          <p className="max-w-xl leading-7 text-primary/80 text-sm">
            {description}
          </p>

          <hr className="text-primary/50 my-8" />

          <div className="flex flex-wrap items-center gap-3 my-10">
            <AddToCart
              locale={locale}
              stock={product.stock}
              productId={product.id}
            />
            <ToggleWishlist productId={product.id} />
          </div>

          <div className="rounded-md border border-[#E5E5E5] p-4">
            <div className="flex items-center gap-3 border-b border-[#E5E5E5] pb-3">
              <Delivery color="black" />
              <div>
                <p className="font-semibold text-primary">
                  {locale === "ar" ? "توصيل مجاني" : "Free delivery"}
                </p>
                <p className="text-sm text-primary/70">
                  {locale === "ar"
                    ? "للطلبات فوق 140 دولارًا"
                    : "For orders over $140"}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <ReturnDelivery />
              <div>
                <p className="font-semibold text-primary">
                  {locale === "ar" ? "ضمان الجودة" : "Quality guarantee"}
                </p>
                <p className="text-sm text-primary/70">
                  {locale === "ar"
                    ? "استرداد خلال 30 يومًا"
                    : "30-day return policy"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-primary">
              {locale === "ar" ? "منتجات ذات صلة" : "Related products"}
            </h2>
            <Link
              href={`/category/${product[`category_${locale}`]}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary"
            >
              {locale === "ar" ? "عرض الكل" : "View all"}
              {locale === "ar" ? <ArrowLeft /> : <ArrowRight />}
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
