"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Heart, Package, Trash2 } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { ProductCardSummary } from "@/lib/data/home";
import { useCartStore } from "@/lib/commerce/cart-store";
import { useWishlistStore } from "@/lib/commerce/wishlist-store";
import { toPositiveInteger } from "@/lib/commerce/types";
import type { Locale } from "@/i18n/routing";

function formatPrice(value: number, locale: Locale) {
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

function WishlistProductImage({
  product,
  title,
}: {
  product: ProductCardSummary;
  title: string;
}) {
  const image = getImageSource(product.image);

  return image ? (
    <Image
      src={image}
      alt={title}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 270px"
      className="object-contain p-5"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center">
      <Package aria-hidden="true" className="size-12 text-primary/35" />
    </div>
  );
}

function WishlistProductCard({ product }: { product: ProductCardSummary }) {
  const t = useTranslations("commerce");
  const feedbackT = useTranslations("messages.wishlist");
  const locale = useLocale() as Locale;
  const { success } = useToast();
  const hasWishlistHydrated = useWishlistStore((state) => state.hasHydrated);
  const hasCartHydrated = useCartStore((state) => state.hasHydrated);
  const removeFromWishlist = useWishlistStore((state) => state.removeItem);
  const addToCart = useCartStore((state) => state.addItem);
  const title = locale === "ar" ? product.title_ar : product.title_en;
  const category = locale === "ar" ? product.category_ar : product.category_en;
  const canMoveToCart = product.stock === undefined || product.stock > 0;
  const isReady = hasWishlistHydrated && hasCartHydrated;

  function handleRemove() {
    if (!isReady) {
      return;
    }

    // API Request Here

    removeFromWishlist(product.id);
    success(feedbackT("success.remove"));
  }

  function handleMoveToCart() {
    const quantity = toPositiveInteger(1);

    if (!isReady || !canMoveToCart || !quantity) {
      return;
    }

    // API Request Here

    addToCart({ product, quantity });
    removeFromWishlist(product.id);
    success(feedbackT("success.moveToCart"));
  }

  return (
    <article className="min-w-0">
      <div className="group relative aspect-27/25 overflow-hidden rounded-sm bg-[#F5F5F5]">
        <WishlistProductImage product={product} title={title} />

        {product.discountPercentage > 0 ? (
          <span className="absolute inset-s-3 top-3 rounded-sm bg-[#DB4444] px-3 py-1 font-poppins text-xs font-normal leading-4.5 text-[#FAFAFA]">
            -{Math.round(product.discountPercentage)}%
          </span>
        ) : null}

        <button
          type="button"
          aria-label={t("removeWishlistItem", { product: title })}
          title={t("removeWishlistItem", { product: title })}
          onClick={handleRemove}
          disabled={!isReady}
          className="absolute inset-e-3 top-3 flex size-8.5 items-center justify-center rounded-sm bg-white text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </button>

        <button
          type="button"
          onClick={handleMoveToCart}
          disabled={!isReady || !canMoveToCart}
          className="absolute inset-x-0 bottom-0 flex h-10.25 items-center justify-center gap-2 rounded-b-sm bg-black font-poppins text-xs font-normal leading-4.5 text-white transition-colors hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Image
            src="/images/commerce/cart.svg"
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
          {canMoveToCart ? t("moveToCart") : t("outOfStock")}
        </button>
      </div>

      <div className="mt-4 flex flex-col items-start gap-2 font-poppins text-base font-medium leading-6">
        <Link
          href={`/product/${product.id}`}
          className="line-clamp-2 text-black transition-colors hover:text-secondary focus-visible:outline-none focus-visible:underline"
        >
          {title}
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-[#DB4444]">
            {formatPrice(product.price, locale)}
          </span>
          {product.oldPrice !== undefined ? (
            <span className="text-black line-through opacity-50">
              {formatPrice(product.oldPrice, locale)}
            </span>
          ) : null}
        </div>
        <span className="text-xs font-normal leading-4.5 text-primary/55">
          {category}
        </span>
      </div>
    </article>
  );
}

function WishlistLoadingState() {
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

function EmptyWishlistState() {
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

export function WishlistPage() {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const items = useWishlistStore((state) => state.items);
  const clearItems = useWishlistStore((state) => state.clearItems);
  const hasWishlistHydrated = useWishlistStore((state) => state.hasHydrated);
  const hasCartHydrated = useCartStore((state) => state.hasHydrated);
  const addItem = useCartStore((state) => state.addItem);
  const isReady = hasWishlistHydrated && hasCartHydrated;

  function handleMoveAllToCart() {
    if (!isReady) {
      return;
    }
    // API Request Here

    items.forEach((item) => addItem({ product: item, quantity: 1 }));
    clearItems();
  }

  return (
    <div className="mx-auto w-full max-w-292.5 px-4 py-8 sm:px-5 sm:py-10 md:py-14">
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
            {t("wishlist")}
          </li>
        </ol>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 font-poppins text-sm font-medium text-secondary">
            {t("savedItems")}
          </p>
          <h1 className="font-poppins text-2xl font-semibold leading-8 text-primary sm:text-3xl">
            {t("wishlist")}
          </h1>
        </div>
        {isReady ? (
          <p className="text-sm text-primary/60" aria-live="polite">
            {t("wishlistItemCount", { count: items.length })}
          </p>
        ) : null}
      </header>

      {!isReady ? (
        <WishlistLoadingState />
      ) : items.length === 0 ? (
        <EmptyWishlistState />
      ) : (
        <>
          <div className="flex gap-3 justify-between">
            <div className="mb-6 flex justify-end">
              <Link
                href="/category"
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-primary/40 px-6 text-sm font-medium text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <ArrowRight
                  className={locale === "ar" ? "" : "rotate-180"}
                  aria-hidden="true"
                />
                {t("continueShopping")}
              </Link>
            </div>
            <div className="mb-6 flex justify-end">
              <Button
                variant="outline"
                onClick={handleMoveAllToCart}
                className="cursor-pointer hover:bg-transparentinline-flex min-h-11 items-center gap-2 rounded-sm border border-primary/40 px-6 text-sm font-medium text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {t("moveAllToCart")}
                <ArrowRight
                  className={locale === "ar" ? "rotate-180" : ""}
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-x-7.5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <li key={product.id} className="min-w-0">
                <WishlistProductCard product={product} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
