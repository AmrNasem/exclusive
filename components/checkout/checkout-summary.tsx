"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import CartProductImage from "@/components/cart/cart-item-image";
import { Locale } from "@/i18n/routing";
import { formatPrice } from "@/lib/utils";
import { selectCartSubtotal, useCartStore } from "@/store/cart-store";
import useCheckoutForm from "@/hooks/use-checkout-form";
import { Loader2 } from "lucide-react";

const paymentLogos = [
  { src: "/images/commerce/payment-bkash.png", alt: "bKash" },
  { src: "/images/commerce/payment-visa.png", alt: "Visa" },
  { src: "/images/commerce/payment-mastercard.png", alt: "Mastercard" },
  { src: "/images/commerce/payment-nagad.png", alt: "Nagad" },
];

export function CheckoutSummary({ isReviewing }: { isReviewing: boolean }) {
  const t = useTranslations("commerce");
  const checkoutT = useTranslations("commerce.checkoutForm");
  const locale = useLocale() as Locale;
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const subtotal = selectCartSubtotal(items);
  const { paymentMethod, setPaymentMethod, isSubmitting } = useCheckoutForm();

  return (
    <aside
      className="w-full lg:max-w-117.5 space-y-8"
      aria-label={t("orderSummary")}
    >
      <section>
        <h2 className="mb-6 text-xl font-medium text-primary">
          {t("orderSummary")}
        </h2>
        {!hasHydrated ? (
          <p className="text-sm text-primary/55">{t("cartLoading")}</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-primary/55">{t("emptyCart")}</p>
        ) : (
          <ul className="space-y-4">
            {items.map((item) => {
              const productTitle =
                locale === "ar"
                  ? item.product.title_ar || item.product.title_en
                  : item.product.title_en;

              return (
                <li
                  key={item.product.id}
                  className="grid grid-cols-[54px_minmax(0,1fr)_auto] items-center gap-4"
                >
                  <CartProductImage item={item} alt={productTitle} />
                  <span className="min-w-0 truncate text-sm text-primary">
                    {productTitle}
                    {item.quantity > 1 ? ` × ${item.quantity}` : ""}
                  </span>
                  <span className="text-sm tabular-nums text-primary">
                    {formatPrice(item.product.price * item.quantity, locale)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <dl className="space-y-4 text-sm">
        <div className="flex items-center justify-between gap-4 border-b border-grey-border pb-4">
          <dt>{t("subtotal")}</dt>
          <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-b border-grey-border pb-4">
          <dt>{t("shipping")}</dt>
          <dd>{t("free")}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 font-medium">
          <dt>{t("total")}</dt>
          <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
        </div>
      </dl>

      <fieldset className="space-y-5">
        <legend className="sr-only">{checkoutT("paymentMethod")}</legend>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-4 text-base text-primary">
            <input
              type="radio"
              name="paymentMethod"
              value="bank"
              checked={paymentMethod === "bank"}
              onChange={() => setPaymentMethod("bank")}
              className="size-6 accent-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            />
            {checkoutT("bank")}
          </label>
          <ul
            className="flex items-center gap-2"
            aria-label={checkoutT("bankCards")}
          >
            {paymentLogos.map((logo) => (
              <li key={logo.alt}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={42}
                  height={28}
                  className="h-7 w-10.5 object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-4 text-base text-primary">
          <input
            type="radio"
            name="paymentMethod"
            value="cash"
            checked={paymentMethod === "cash"}
            onChange={() => setPaymentMethod("cash")}
            className="size-6 accent-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          />
          {checkoutT("cashOnDelivery")}
        </label>
      </fieldset>

      {/* <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          aria-label={checkoutT("couponCode")}
          placeholder={checkoutT("couponCode")}
          className="h-full w-full flex-1 rounded-sm border-primary bg-white px-6 text-base placeholder:text-primary/50"
        />
        <Button
          type="button"
          variant="secondary"
          className="cursor-pointer min-w-44 text-nowrap"
        >
          {checkoutT("applyCoupon")}
        </Button>
      </div> */}

      <Button
        type="submit"
        form="shipping-address-form"
        variant="secondary"
        size="lg"
        disabled={!hasHydrated || items.length === 0 || isSubmitting}
        className="w-full lg:w-47.5 enabled:cursor-pointer disabled:opacity-50 disabled:bg-secondary"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" />
        ) : isReviewing ? (
          checkoutT("placeOrder")
        ) : (
          checkoutT("reviewOrder")
        )}
      </Button>
    </aside>
  );
}
