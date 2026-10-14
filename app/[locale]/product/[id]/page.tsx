import ProductCard from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Heart, ShieldCheck, Truck, ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { id } = await params;
  const [data, locale] = await Promise.all([
    fetchHomePageData().catch(() => getFallbackHomePageData()),
    getLocale() as Promise<"en" | "ar">,
  ]);

  const product = data.products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = data.products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const productTitle = product[`title_${locale}`];
  const description = product[`description_${locale}`];

  return (
    <div className="container py-8 md:py-12">
      <div className="mb-6 flex items-center gap-2 text-sm text-primary/70">
        <Link href="/" className="hover:text-secondary">
          {locale === "ar" ? "الرئيسية" : "Home"}
        </Link>
        <span>/</span>
        <Link href="/category" className="hover:text-secondary">
          {locale === "ar" ? "الفئات" : "Categories"}
        </Link>
        <span>/</span>
        <span className="text-primary">{productTitle}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-md border border-[#E5E5E5] bg-[#F5F5F5] p-4 md:p-6">
          <div className="relative h-[420px] w-full overflow-hidden rounded-md bg-white">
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
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              {locale === "ar" ? "منتج" : "Product"}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">
              {productTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-semibold text-primary">
              ${product.price}
            </span>
            {product.oldPrice ? (
              <span className="text-xl text-primary/40 line-through">
                ${product.oldPrice}
              </span>
            ) : null}
          </div>

          <p className="max-w-xl text-base leading-7 text-primary/80">{description}</p>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" className="min-w-[180px]">
              {locale === "ar" ? "أضف إلى السلة" : "Add to cart"}
            </Button>
            <Button variant="outline" size="lg" className="min-w-[180px]">
              <Heart className="size-4" />
              {locale === "ar" ? "إضافة للمفضلة" : "Add to wishlist"}
            </Button>
          </div>

          <div className="rounded-md border border-[#E5E5E5] bg-[#F5F5F5] p-4">
            <div className="flex items-center gap-3 border-b border-[#E5E5E5] pb-3">
              <Truck className="size-5 text-secondary" />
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
              <ShieldCheck className="size-5 text-secondary" />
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
            <Link href="/category" className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
              {locale === "ar" ? "عرض الكل" : "View all"}
              {locale === "ar" ? <ArrowLeft /> : <ArrowRight />}
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
