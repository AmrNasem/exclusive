"use client";

import { HomePageData } from "@/lib/data/home";
import { Section } from "../ui/section";
import ProductCard from "../ui/product-card";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import usePaginate from "@/hooks/use-paginate";

export default function ExploreProductsSection({
  products,
}: {
  products: HomePageData["products"];
}) {
  const t = useTranslations("home.exploreProducts");
  const {
    paginatedItems: productsInPage,
    onDecrement,
    onIncrement,
    incrementDisabled,
    decrementDisabled,
  } = usePaginate(products);
  const locale = useLocale();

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
            aria-label="More Products"
          >
            {locale === "ar" ? <ArrowRight /> : <ArrowLeft />}
          </button>
          <button
            onClick={onIncrement}
            disabled={incrementDisabled}
            className="disabled:opacity-40 enabled:cursor-pointer hover:bg-product-card-bg rounded-full size-11.5 duration-150 bg-product-card-bg/70 flex justify-center items-center"
            aria-label="Previous Products"
          >
            {locale === "ar" ? <ArrowLeft /> : <ArrowRight />}
          </button>
        </div>
      </Section.Header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {productsInPage.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
      <Button
        variant="secondary"
        className="px-12 font-medium mt-15 block mx-auto"
      >
        {t("viewAll")}
      </Button>
    </Section>
  );
}
