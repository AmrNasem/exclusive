"use client";

import { HomePageData } from "@/lib/data/home";
import { Section } from "../ui/section";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import usePaginate from "@/hooks/use-paginate";
import { Locale } from "@/i18n/routing";

export default function BrowseCategoriesSection({
  categories,
}: {
  categories: HomePageData["categories"];
}) {
  const {
    paginatedItems: categoriesInPage,
    onDecrement,
    onIncrement,
    incrementDisabled,
    decrementDisabled,
  } = usePaginate(categories, 6);

  const locale = useLocale() as Locale;
  const t = useTranslations("home.browseCategory");

  return (
    <Section>
      <Section.Eyebrow eyebrow={t("eyebrow")} />
      <Section.Header>
        <Section.Title title={t("title")} />
        <div className="flex gap-2">
          <button
            onClick={onDecrement}
            disabled={decrementDisabled}
            className="disabled:opacity-40 enabled:cursor-pointer hover:bg-product-card-bg rounded-full size-11.5 duration-150 bg-product-card-bg/70 flex justify-center items-center"
            aria-label="More Categories"
          >
            {locale === "ar" ? <ArrowRight /> : <ArrowLeft />}
          </button>
          <button
            onClick={onIncrement}
            disabled={incrementDisabled}
            className="disabled:opacity-40 enabled:cursor-pointer hover:bg-product-card-bg rounded-full size-11.5 duration-150 bg-product-card-bg/70 flex justify-center items-center"
            aria-label="Previous Categories"
          >
            {locale === "ar" ? <ArrowLeft /> : <ArrowRight />}
          </button>
        </div>
      </Section.Header>
      <div className="grid gap-7.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {categoriesInPage.map((category) => (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className={`min-w-37.5 duration-150 transition-colors flex flex-col items-center justify-center gap-5 rounded-md border border-[#0000004d] hover:bg-secondary hover:text-white hover:border-secondary p-6 text-center ${category.accent}`}
          >
            <div className="flex size-14 items-center justify-center">
              <Star className="size-6" />
            </div>
            <span className="text-lg font-medium">
              {category[`name_${locale}`]}
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
