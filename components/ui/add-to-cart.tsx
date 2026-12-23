"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "./button";
import useCart from "@/hooks/use-cart";
import { useTranslations } from "use-intl";

function AddToCart({ productId }: { productId: string }) {
  const { handleAddToCart } = useCart(productId);
  const t = useTranslations("product");

  return (
    <Button
      variant="primary"
      onClick={() => handleAddToCart()}
      className="rounded-t-none duration-200 flex gap-2 items-center justify-center w-full text-sm px-1 py-2 cursor-pointer"
      aria-label="Add to cart"
    >
      <ShoppingCart className="size-4" />
      <span>{t("addToCart")}</span>
    </Button>
  );
}

export default AddToCart;
