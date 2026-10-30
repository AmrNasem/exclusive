"use client";

import { useEffect } from "react";

import { hydrateCartStore } from "@/store/cart-store";
import { hydrateWishlistStore } from "@/store/wishlist-store";

export function CommerceStoreHydrator() {
  useEffect(() => {
    void hydrateCartStore();
    void hydrateWishlistStore();
  }, []);

  return null;
}
