"use client";

import { Heart, ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { Locale } from "@/i18n/routing";
import useCart from "@/hooks/use-cart";
import { ProductCardSummary } from "@/lib/data/home";
import useWishlist from "@/hooks/use-wishlist";

// type ProductCardDTO = {
//   id: string;
//   title_en: string;
//   title_ar: string;
//   price: number;
//   oldPrice?: number;
//   discountPercentage?: number;
//   description_en: string;
//   description_ar: string;
//   category: string;
//   image: string;
//   rating: {
//     rate: number;
//     count: number;
//   };
// };

function ProductCard({
  product,
  className,
}: {
  product: ProductCardSummary;
  className?: string;
}) {
  const t = useTranslations("product");
  const locale = useLocale() as Locale;
  const { handleAddToCart } = useCart(product.id);
  const { handleToggleProduct, isWishlisted, isPending } = useWishlist(
    product.id,
  );

  return (
    <article
      className={cn(
        "rounded-sm duration-200 hover:-translate-y-1 block group h-full relative",
        className,
      )}
    >
      <Link
        href={`/product/${product.id}`}
        className="absolute inset-0 z-10 w-full h-full"
        aria-label={`Visit product ${product.title_en}`}
      />

      <figure className="bg-product-card-bg relative h-62.5 overflow-hidden rounded-t-lg">
        <button
          onClick={handleToggleProduct}
          disabled={isPending}
          className="disabled:opacity-50 z-20 group-hover:opacity-100 absolute inset-e-2 top-2 w-7 h-7 flex items-center justify-center rounded-full bg-white duration-150 enabled:cursor-pointer"
          aria-label="Add to wishlist"
        >
          <Heart
            className={cn(
              "size-4",
              isWishlisted ? "fill-current text-red-500" : "text-primary",
            )}
          />
        </button>
        {product.discountPercentage && (
          <span className="text-product-card-bg text-xs bg-secondary py-1 px-3 rounded-sm absolute top-3 inset-s-3">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        <Image
          src={product.image}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          alt={product[`title_${locale}`]}
          className="object-contain block group-hover:scale-[1.03] duration-150"
        />
        <div className="md:opacity-0 z-20 group-hover:opacity-100 md:translate-y-1 group-hover:translate-y-0 absolute bottom-0 inset-s-0 w-full duration-150">
          {/* <AddToCart product={product} className="bg-primary hover:bg-primary/80 duration-200 text-white flex gap-2 items-center justify-center w-full text-sm p-1 rounded-md cursor-pointer">
            <ShoppingCart className="size-4" />
            <span>{t("add-to-cart")}</span>
          </AddToCart> */}
          <Button
            variant="primary"
            onClick={() => handleAddToCart()}
            className="rounded-t-none duration-200 flex gap-2 items-center justify-center w-full text-sm px-1 py-2 cursor-pointer"
            aria-label="Add to cart"
          >
            <ShoppingCart className="size-4" />
            <span>{t("addToCart")}</span>
          </Button>
        </div>
      </figure>
      <div className="p-4 space-y-2">
        <h3 className="text-primary font-semibold line-clamp-2">
          <Link href={`/product/${product.id}`}>
            {product[`title_${locale}`]}
          </Link>
        </h3>

        <div className="flex gap-3 items-end font-medium">
          <span className="text-secondary">${product.price}</span>
          <span className="text-button-primary/50 line-through">
            ${product.oldPrice}
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                fill="currentColor"
                className={cn(
                  "size-4",
                  index < Math.round(product.rating.rate)
                    ? "text-star-active"
                    : "text-star-inactive",
                )}
              />
            ))}
          </div>
          <span className="text-sm text-primary/50">
            ({product.rating.count})
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
