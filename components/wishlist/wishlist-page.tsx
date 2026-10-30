"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import type { Locale } from "@/i18n/routing";
import WishlistCard from "./wishlist-card";
import WishlistLoadingState from "./skeleton-loading";
import EmptyWishlistState from "./empty-wishlist";
import WishlistBreadCrumb from "./wishlist-breadcrumb";
import MoveAllToCart from "@/wishlist/move-all-to-cart";

export function WishlistPage() {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const items = useWishlistStore((state) => state.items);
  const hasWishlistHydrated = useWishlistStore((state) => state.hasHydrated);
  const hasCartHydrated = useCartStore((state) => state.hasHydrated);
  const isReady = hasWishlistHydrated && hasCartHydrated;

  return (
    <div className="mx-auto w-full max-w-292.5 px-4 py-8 sm:px-5 sm:py-10 md:py-14">
      <WishlistBreadCrumb />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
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
      </div>

      {!isReady ? (
        <WishlistLoadingState />
      ) : items.length === 0 ? (
        <EmptyWishlistState />
      ) : (
        <>
          <div className="flex gap-3 justify-between flex-wrap mb-6">
            <div className="flex justify-end">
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
            <div className="flex justify-end">
              <MoveAllToCart isReady={isReady} />
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-x-7.5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <li key={product.id} className="min-w-0">
                <WishlistCard product={product} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
