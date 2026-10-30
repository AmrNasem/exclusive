import { ShoppingBag } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button } from "../ui/button";

export default function EmptyCartState() {
  const t = useTranslations("commerce");

  return (
    <section className="flex min-h-72 flex-col items-center justify-center border border-dashed border-grey-border px-6 py-12 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-product-card-bg text-primary">
        <ShoppingBag aria-hidden="true" className="size-7" />
      </div>
      <h2 className="text-xl font-semibold text-primary">{t("emptyCart")}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-primary/65">
        {t("emptyCartDescription")}
      </p>
      <Button href="/" variant="secondary" className="mt-6">
        {t("browseProducts")}
      </Button>
    </section>
  );
}