"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

import type { ProductCardSummary } from "@/lib/data/home";
import { useCartStore } from "@/lib/commerce/cart-store";
import { useWishlistStore } from "@/lib/commerce/wishlist-store";
import { toPositiveInteger } from "@/lib/commerce/types";
import { Button } from "@/components/ui/button";
import { WishlistToggleButton } from "@/components/commerce/wishlist-toggle-button";

export function ProductDetailActions({
  product,
}: {
  product: ProductCardSummary;
}) {
  const t = useTranslations("commerce");
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");
  const cartHydrated = useCartStore((state) => state.hasHydrated);
  const wishlistHydrated = useWishlistStore((state) => state.hasHydrated);
  const addItem = useCartStore((state) => state.addItem);
  const maxQuantity = product.stock;
  const inStock = maxQuantity === undefined || maxQuantity > 0;
  const actionsReady = cartHydrated && wishlistHydrated;

  function updateQuantity(nextQuantity: number) {
    if (maxQuantity !== undefined && nextQuantity > maxQuantity) {
      return;
    }

    if (toPositiveInteger(nextQuantity)) {
      setQuantity(nextQuantity);
    }
  }

  function addToCart() {
    if (!actionsReady || !inStock) {
      return;
    }

    addItem({product, quantity});
    setFeedback(t("addedToCart"));
  }

  return (
    <div>
      <div className="my-10 flex flex-wrap items-center gap-3">
        <div className="flex rounded-sm" aria-label={t("quantity")}>
          <Button
            variant="secondary"
            type="button"
            aria-label={t("decreaseQuantity")}
            onClick={() => updateQuantity(quantity - 1)}
            className="rounded-e-none px-2 disabled:opacity-70"
            disabled={!actionsReady || quantity <= 1}
          >
            <Minus className="size-4" />
          </Button>
          <span className="flex min-w-14 items-center justify-center border-y border-[#E5E5E5] px-4 text-sm">
            {quantity}
          </span>
          <Button
            variant="secondary"
            type="button"
            aria-label={t("increaseQuantity")}
            onClick={() => updateQuantity(quantity + 1)}
            className="rounded-s-none px-2 disabled:opacity-70"
            disabled={!actionsReady || (maxQuantity !== undefined && quantity >= maxQuantity)}
          >
            <Plus className="size-4" />
          </Button>
        </div>
        <Button
          variant="secondary"
          type="button"
          onClick={addToCart}
          disabled={!actionsReady || !inStock}
          className="min-w-37.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {t("addToCart")}
        </Button>
        <WishlistToggleButton
          product={product}
          iconOnly={false}
          onToggle={(isSaved) =>
            setFeedback(isSaved ? t("savedToWishlist") : t("removedFromWishlist"))
          }
        />
      </div>
      <p className="min-h-5 text-sm text-button-green" role="status" aria-live="polite">
        {feedback}
      </p>
    </div>
  );
}
