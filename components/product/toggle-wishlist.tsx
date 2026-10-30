"use client";

import useWishlist from "@/hooks/use-wishlist";
import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

function ToggleWishlist({productId}: {productId: string}) {
  const { handleToggleProduct, isWishlisted, isPending } = useWishlist(productId);

  return (
    <Button disabled={isPending} onClick={handleToggleProduct} variant="outline" size="md" className="disabled:opacity-50">
      <Heart
        className={cn(
          "size-5 duration-150",
          isWishlisted ? "fill-current text-red-500" : "text-primary",
        )}
      />
    </Button>
  );
}

export default ToggleWishlist;
