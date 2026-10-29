"use client";

import { useEffect } from "react";

import { hydrateCartStore } from "@/lib/commerce/cart-store";
import { hydrateWishlistStore } from "@/lib/commerce/wishlist-store";

export function CommerceStoreHydrator() {
  useEffect(() => {
    void hydrateCartStore();
    void hydrateWishlistStore();
  }, []);

  return null;
}
