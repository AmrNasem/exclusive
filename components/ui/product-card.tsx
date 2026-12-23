import { Star } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ProductCardSummary } from "@/lib/data/home";
import AddToCart from "./add-to-cart";
import ToggleProductToWishlist from "./toggle-product-to-wishlist";
import { Locale } from "@/i18n/routing";

function ProductCard({
  product,
  className,
  locale = "en"
}: {
  product: ProductCardSummary;
    className?: string;
  locale?: string
  }) {
  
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
        <ToggleProductToWishlist productId={product.id} />
        {product.discountPercentage && (
          <span className="text-product-card-bg text-xs bg-secondary py-1 px-3 rounded-sm absolute top-3 inset-s-3">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
        <Image
          src={product.image}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          alt={product[`title_${locale as Locale}`]}
          className="object-contain block group-hover:scale-[1.03] duration-150"
        />
        <div className="md:opacity-0 z-20 group-hover:opacity-100 md:translate-y-1 group-hover:translate-y-0 absolute bottom-0 inset-s-0 w-full duration-150">
          <AddToCart productId={product.id} />
        </div>
      </figure>
      <div className="p-4 space-y-2">
        <h3 className="text-primary font-semibold line-clamp-2">
          <Link href={`/product/${product.id}`}>
            {product[`title_${locale as Locale}`]}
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
