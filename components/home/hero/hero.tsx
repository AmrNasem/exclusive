import { Link } from "@/i18n/navigation";
import { CategorySummary, ProductCardSummary } from "@/lib/data/home";
import { ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import HeroSlider from "./hero-slider";
import { cn } from "@/lib/utils";
import { Locale } from "@/i18n/routing";

export default async function HeroSection({
  heroProducts,
  categories,
}: {
  heroProducts: ProductCardSummary[];
  categories: CategorySummary[] | null;
}) {
  const t = await getTranslations("home");
  const locale = (await getLocale()) as Locale;

  const heroBanners = heroProducts.map((product) => ({
    image: product.image,
    productName: product[`title_${locale}`],
    logo: "/images/hero/apple-logo.png",
    title: t("heroTitle"),
  }));

  return (
    <section className="flex flex-col-reverse gap-6 md:gap-10 lg:flex-row">
      <aside className="w-full lg:max-w-[22%] border-t lg:border-e border-grey-border pt-6 md:pt-8">
        <ul className="space-y-3 text-sm font-medium text-[#202C46]">
          {categories &&
            categories.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="flex items-center justify-between gap-3 rounded-sm px-2 py-2 transition-colors text-primary hover:text-primary/80"
                >
                  <span>{category[`name_${locale}`]}</span>
                  <ChevronRight
                    className={cn(
                      "size-5",
                      locale === "ar" ? "rotate-180" : "",
                    )}
                  />
                </Link>
              </li>
            ))}
        </ul>
      </aside>

      <HeroSlider
        heroBanners={heroBanners}
        ctaLabel={t("shopNow")}
        className="pt-6 md:pt-8"
      />
    </section>
  );
}
