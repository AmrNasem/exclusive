import { useTranslations } from "use-intl";

export default function WishlistLoadingState() {
  const t = useTranslations("commerce");

  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{t("wishlistLoading")}</span>
      <div className="grid grid-cols-1 gap-x-7.5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="animate-pulse">
            <div className="aspect-27/25 rounded-sm bg-product-card-bg" />
            <div className="mt-4 h-5 w-3/4 rounded-sm bg-product-card-bg" />
            <div className="mt-3 h-5 w-1/2 rounded-sm bg-product-card-bg" />
          </div>
        ))}
      </div>
    </div>
  );
}