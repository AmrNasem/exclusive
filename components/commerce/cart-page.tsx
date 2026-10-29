"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Minus, Package, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import {
  selectCartItemCount,
  selectCartSubtotal,
  useCartStore,
} from "@/lib/commerce/cart-store";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/lib/commerce/types";
import { Locale } from "@/i18n/routing";
import useCart from "@/hooks/use-cart";

function formatPrice(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function getImageSource(image: string): string | null {
  if (image.startsWith("/")) {
    return image;
  }

  try {
    const url = new URL(image);
    const allowedHosts = ["cdn.dummyjson.com", "fakestoreapi.com"];

    return url.protocol === "https:" && allowedHosts.includes(url.hostname)
      ? image
      : null;
  } catch {
    return null;
  }
}

function CartProductImage({ item, alt }: { item: CartItem; alt: string }) {
  const image = getImageSource(item.product.image);

  return (
    <div className="relative flex size-14 bg-product-card-bg shrink-0 items-center justify-center overflow-hidden rounded-sm sm:size-16">
      {image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      ) : (
        <Package aria-hidden="true" className="size-8 text-primary/35" />
      )}
    </div>
  );
}

function CartQuantityControl({ item }: { item: CartItem }) {
  const t = useTranslations("commerce");
  const { handleIncrementQuantity, handleDecrementQuantity } = useCart(
    item.product.id,
  );

  return (
    <div className="inline-flex h-10 items-center overflow-hidden rounded-sm border border-primary/30">
      <button
        type="button"
        aria-label={t("decreaseQuantity", { product: item.product.title_en })}
        onClick={handleDecrementQuantity}
        disabled={item.quantity <= 1}
        className="flex size-10 items-center justify-center text-primary transition-colors enabled:hover:bg-product-card-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span
        className="min-w-10 px-2 text-center text-sm font-medium tabular-nums"
        aria-live="polite"
      >
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label={t("increaseQuantity", { product: item.product.title_en })}
        onClick={handleIncrementQuantity}
        className="disabled:opacity-40 disabled:cursor-not-allowed flex size-10 items-center justify-center text-primary transition-colors enabled:hover:bg-product-card-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
        disabled={!!item.product.stock && item.quantity >= item.product.stock}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function CartItemRow({ item }: { item: CartItem }) {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const { handleRemoveFromCart } = useCart(item.product.id);
  const title = locale === "ar" ? item.product.title_ar : item.product.title_en;
  const lineTotal = item.product.price * item.quantity;

  return (
    <li className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 shadow-md shadow-grey-border/50 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.8fr)_0.7fr_0.9fr_0.8fr_auto] lg:gap-6">
      <div className="flex min-w-0 items-center gap-4">
        <Link href={`/product/${item.product.id}`}>
          <CartProductImage item={item} alt={title} />
        </Link>
        <div className="min-w-0">
          <Link href={`/product/${item.product.id}`}>
            <h2 className="line-clamp-2 text-sm font-medium text-primary sm:text-base">
              {title}
            </h2>
          </Link>
          <p className="mt-1 text-xs text-primary/55">
            {item.product[`category_${locale}`]}
          </p>
          <p className="mt-2 text-sm font-medium text-primary lg:hidden">
            {formatPrice(item.product.price, locale)}
          </p>
        </div>
      </div>

      <p className="hidden text-sm font-medium text-primary lg:block">
        {formatPrice(item.product.price, locale)}
      </p>

      <div className="col-start-1 row-start-2 lg:col-auto lg:row-auto">
        <CartQuantityControl item={item} />
      </div>

      <div className="col-start-2 row-start-2 flex items-center justify-end gap-3 lg:col-auto lg:row-auto lg:justify-start">
        <span className="text-sm font-semibold tabular-nums text-primary">
          {formatPrice(lineTotal, locale)}
        </span>
        <button
          type="button"
          aria-label={t("removeItem", { product: title })}
          onClick={handleRemoveFromCart}
          className="flex size-10 items-center justify-center cursor-pointer rounded-sm text-primary/55 transition-colors hover:bg-error-50 hover:text-error-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error-600"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </button>
      </div>
    </li>
  );
}

function CartLoadingState() {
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

function EmptyCartState() {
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

export function CartPage() {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const items = useCartStore((state) => state.items);
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const itemCount = useCartStore((state) => selectCartItemCount(state.items));
  const subtotal = useCartStore((state) => selectCartSubtotal(state.items));

  console.log(items);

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
