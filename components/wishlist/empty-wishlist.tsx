import { Heart } from "lucide-react";
import { useTranslations } from "use-intl";
import { Button } from "../ui/button";

export default function EmptyWishlistState() {
  const t = useTranslations("commerce");

  return (
    <section className="flex min-h-72 flex-col items-center justify-center border border-dashed border-grey-border px-6 py-12 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-product-card-bg text-primary">
        <Heart aria-hidden="true" className="size-7" />
      </div>
      <h2 className="text-xl font-semibold text-primary">
        {t("emptyWishlist")}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-primary/65">
        {t("emptyWishlistDescription")}
      </p>
      <Button href="/category" variant="secondary" className="mt-6">
        {t("browseProducts")}
      </Button>
    </section>
  );
}
