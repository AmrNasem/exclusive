"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

import type { ProductCardSummary } from "@/lib/data/home";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist-store";

type WishlistToggleButtonProps = {
  product: ProductCardSummary;
  iconOnly?: boolean;
  className?: string;
  onToggle?: (isSaved: boolean) => void;
};

export function WishlistToggleButton({
  product,
  iconOnly = true,
  className,
  onToggle,
}: WishlistToggleButtonProps) {
  const t = useTranslations("commerce");
  const hasHydrated = useWishlistStore((state) => state.hasHydrated);
  const isSaved = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  );
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const label = isSaved ? t("removeFromWishlist") : t("addToWishlist");

  function handleToggle() {
    if (!hasHydrated) {
      return;
    }

    onToggle?.(toggleItem(product));
  }

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isSaved}
      title={label}
      disabled={!hasHydrated}
      onClick={handleToggle}
      className={cn(
        iconOnly
          ? "flex size-8 items-center justify-center rounded-full bg-white text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
          : "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#E5E5E5] bg-white px-4 font-medium text-primary transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      <Heart
        className={cn("size-5", isSaved ? "fill-current text-secondary" : "")}
      />
      {!iconOnly ? <span>{label}</span> : null}
    </button>
  );
}
