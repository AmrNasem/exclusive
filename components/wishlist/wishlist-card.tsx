import { useToast } from "@/hooks/use-toast";
import { Locale } from "@/i18n/routing";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { ProductCardSummary } from "@/lib/data/home";
import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import WishlistProductImage from "./wishlist-product-image";

function formatPrice(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export default function WishlistCard({
  product,
}: {
  product: ProductCardSummary;
}) {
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
    if (!isReady || !canMoveToCart) {
      return;
    }

    // API Request Here

    addToCart({ product, quantity: 1 });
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
          className="cursor-pointer absolute inset-e-3 top-3 flex size-8.5 items-center justify-center rounded-sm bg-white text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </button>

        <button
          type="button"
          onClick={handleMoveToCart}
          disabled={!isReady || !canMoveToCart}
          className="cursor-pointer absolute inset-x-0 bottom-0 flex h-10.25 items-center justify-center gap-2 rounded-b-sm bg-black font-poppins text-xs font-normal leading-4.5 text-white transition-colors hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-60"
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
