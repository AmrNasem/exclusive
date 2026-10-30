"use client";

import { useWishlistStore } from "@/lib/commerce/wishlist-store";
import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function WishlistNavigator() {
  const t = useTranslations("common");
  const items = useWishlistStore((state) => state.items);

  return (
    <Link
      href="/wishlist"
      aria-label={t("wishlist")}
      className="relative flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-[#f5f5f5]"
    >
      <span className="absolute top-0 inset-e-0 px-1 z-10 flex justify-center items-center text-[10px] font-semibold rounded-full bg-secondary text-white">
        {items.length}
      </span>

      <Heart className="size-5" />
    </Link>
  );
}
