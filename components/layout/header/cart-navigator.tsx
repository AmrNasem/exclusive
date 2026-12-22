"use client";

import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cart-store";
import { ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

export default function CartNavigator() {
  const t = useTranslations("common");
  const items = useCartStore((state) => state.items);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <Link
      href="/cart"
      aria-label={t("cart")}
      className="relative flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-[#f5f5f5]"
    >
      <span className="absolute top-0 inset-e-0 px-1 z-10 flex justify-center items-center text-[10px] font-semibold rounded-full bg-secondary text-white">
        {itemCount}
      </span>
      <ShoppingCart className="size-5" />
    </Link>
  );
}
