import { HomePageData } from "@/lib/data/home";
import { Section } from "../../ui/section";
import NewArrivalCard from "./new-arrival-card";
import { getTranslations } from "next-intl/server";

export default async function NewArrivalsSection({
  products,
}: {
  products: HomePageData["products"];
}) {
  const t = await getTranslations("home.newArrivals");

  return (
    <Section>
      <Section.Eyebrow eyebrow={t("eyebrow")} />
      <Section.Header>
        <Section.Title title={t("title")} />
      </Section.Header>
      <div className="grid gap-7.5 lg:grid-cols-2">
        <NewArrivalCard key={products[0].id} product={products[0]} />
        <div className="grid gap-7.5">
          <NewArrivalCard key={products[1].id} product={products[1]} />
          <div className="grid gap-7.5 lg:grid-cols-2">
            <NewArrivalCard key={products[2].id} product={products[2]} />
            <NewArrivalCard key={products[3].id} product={products[3]} />
          </div>
        </div>
      </div>
    </Section>
  );
}
