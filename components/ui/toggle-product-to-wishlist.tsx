"use client";

import useWishlist from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";
import { Heart } from "lucide-react";

function ToggleProductToWishlist({ productId }: { productId: string }) {
  const { handleToggleProduct, isWishlisted, isPending } =
    useWishlist(productId);

  return (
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
  );
}

export default ToggleProductToWishlist;
