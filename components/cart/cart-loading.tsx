import { useTranslations } from "use-intl";

export default function CartLoadingState() {
  const t = useTranslations("commerce");

  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-5 rounded-sm border border-grey-border px-6 py-8"
    >
      <span className="sr-only">{t("cartLoading")}</span>
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          className="flex animate-pulse items-center gap-4 border-b border-grey-border pb-5 last:border-0 last:pb-0"
        >
          <div className="size-20 rounded-sm bg-product-card-bg sm:size-24" />
          <div className="flex-1 space-y-3">
            <div className="h-4 w-2/3 rounded-sm bg-product-card-bg" />
            <div className="h-3 w-1/3 rounded-sm bg-product-card-bg" />
          </div>
          <div className="h-10 w-28 rounded-sm bg-product-card-bg" />
        </div>
      ))}
    </div>
  );
}
