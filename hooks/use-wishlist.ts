"use client";

import { useWishlistStore } from "@/lib/commerce/wishlist-store";
import { toggleProduct } from "@/services/wishlist.service";
import { useToast } from "./use-toast";
import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";

function useWishlist(productId: string) {
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = wishlistItems.find((item) => item.id === productId);
  const { success, error } = useToast();
  const [isPending, setIsPending] = useState(false);
  const t = useTranslations("messages.wishlist");

  const handleToggleProduct = useCallback(async () => {
    try {
      let product = isWishlisted;
      setIsPending(true);
      if (!product) product = await toggleProduct(productId);
      toggleItem(product);
      success(isWishlisted ? t("success.remove") : t("success.add"));
    } catch (err) {
      console.log(err);
      error(isWishlisted ? t("error.remove") : t("error.add"));
    }
    setIsPending(false);
  }, [isWishlisted, productId, toggleItem, success, error, t]);

  return { handleToggleProduct, isWishlisted, isPending };
}

export default useWishlist;
