import { HomePageData } from "@/lib/data/home";
import { Section } from "../ui/section";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "../ui/button";
import ProductCard from "../ui/product-card";

export default async function BestSellingSection({
  products,
}: {
  products: HomePageData["products"];
}) {
  const [t, locale] = await Promise.all([getTranslations("home"), getLocale()]);
  return (
    <Section>
      <Section.Eyebrow eyebrow={t("bestSelling.eyebrow")} />
      <Section.Header>
        <Section.Title title={t("bestSelling.title")} />
        <Button variant="secondary" className="rounded-md px-5">
          {t("viewAll")}
        </Button>
      </Section.Header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
    </Section>
  );
}
