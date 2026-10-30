"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import {
  selectCartItemCount,
  selectCartSubtotal,
  useCartStore,
} from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { Locale } from "@/i18n/routing";
import { formatPrice } from "@/lib/utils";
import CartItemRow from "./cart-item-row";
import CartLoadingState from "./cart-loading";
import EmptyCartState from "./empty-cart";

export function CartPage() {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const itemCount = useCartStore((state) => selectCartItemCount(state.items));
  const subtotal = useCartStore((state) => selectCartSubtotal(state.items));

  return (
    <div className="container py-8 sm:py-10 md:py-14">
      <nav
        aria-label={locale === "ar" ? "مسار التنقل" : "Breadcrumb"}
        className="mb-8 text-sm text-primary/55"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-primary">
              {locale === "ar" ? "الرئيسية" : "Home"}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-primary">
            {t("cart")}
          </li>
        </ol>
      </nav>

      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-2xl font-semibold text-primary sm:text-3xl">
          {t("cart")}
        </h1>
        {hasHydrated && items.length > 0 ? (
          <p className="text-sm text-primary/60">
            {itemCount === 1
              ? t("singleItem")
              : t("itemCount", { count: itemCount })}
          </p>
        ) : null}
      </div>

      {!hasHydrated ? (
        <CartLoadingState />
      ) : items.length === 0 ? (
        <EmptyCartState />
      ) : (
        <>
          <section aria-label={t("cartItems")}>
            <div className="mb-4 hidden grid-cols-[minmax(0,1.8fr)_0.7fr_0.9fr_0.8fr_auto] gap-6 rounded-sm shadow-md shadow-grey-border/50 px-6 py-5 text-sm font-medium text-primary lg:grid">
              <span>{t("cartItems")}</span>
              <span>{t("unitPrice")}</span>
              <span>{t("quantity")}</span>
              <span>{t("subtotal")}</span>
              <span className="sr-only">{t("remove")}</span>
            </div>
            <ul className="rounded-sm">
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </ul>
          </section>

          <div className="mt-6 flex flex-col-reverse gap-8 sm:mt-8 lg:flex-row lg:items-start lg:justify-between">
            <Button href="/" variant="outline" className="w-full sm:w-auto">
              {t("continueShopping")}
            </Button>

            <aside className="w-full rounded-sm border border-primary px-6 py-6 sm:max-w-96 sm:px-7">
              <h2 className="mb-5 text-xl font-medium text-primary">
                {t("orderSummary")}
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-grey-border pb-4 text-sm">
                  <span className="text-primary/70">{t("subtotal")}</span>
                  <span className="font-medium tabular-nums text-primary">
                    {formatPrice(subtotal, locale)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-grey-border pb-4 text-sm">
                  <span className="text-primary/70">{t("shipping")}</span>
                  <span className="font-medium tabular-nums text-primary">
                    {t("free")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-grey-border pb-4 text-sm">
                  <span className="text-primary/70 font-medium">
                    {t("total")}
                  </span>
                  <span className="font-medium tabular-nums text-primary">
                    {formatPrice(subtotal, locale)}
                  </span>
                </div>
              </div>
              <Button
                href="/checkout"
                variant="secondary"
                className="mt-5 w-full"
              >
                {t("proceedToCheckout")}
              </Button>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
