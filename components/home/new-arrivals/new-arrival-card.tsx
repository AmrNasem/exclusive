import { Locale } from "@/i18n/routing";
import { ProductCardSummary } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

export default async function NewArrivalCard({
  product,
}: {
  product: Pick<
    ProductCardSummary,
    | "id"
    | "title_en"
    | "title_ar"
    | "description_en"
    | "description_ar"
    | "image"
  >;
}) {
  const [t, locale] = await Promise.all([
    getTranslations("home.newArrivals"),
    getLocale() as Promise<Locale>,
  ]);

  const cta = t("cta");
  return (
    <article className="relative overflow-hidden min-h-80 rounded-md bg-primary p-6 md:p-8">
      <div
        className={cn(
          "absolute inset-s-1/2 w-1/2 h-full rounded-full bg-[#D9D9D9]/15 blur-3xl",
          locale === "ar" ? "translate-x-1/2" : "-translate-x-1/2",
        )}
      />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <div className="max-w-xs space-y-4">
          <h3 className="text-2xl font-semibold text-white">
            {product[`title_${locale}`]}
          </h3>
          <p
            className="text-sm text-product-card-bg line-clamp-2"
            title={product[`description_${locale}`]}
          >
            {product[`description_${locale}`]}
          </p>
          {!!cta && (
            <Link
              href={`/product/${product.id}`}
              className="pt-3 border-b border-white font-medium text-white"
            >
              {cta}
            </Link>
          )}
        </div>
      </div>
      <Image
        src={product.image}
        alt={product[`title_${locale}`]}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="absolute inset-0 h-full w-full object-contain opacity-85"
      />
    </article>
  );
}
