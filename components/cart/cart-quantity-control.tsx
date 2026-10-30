import useCart from "@/hooks/use-cart";
import { CartItem } from "@/types/cart.type";
import { Minus, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

export default function CartQuantityControl({ item }: { item: CartItem }) {
  const t = useTranslations("commerce");
  const { handleIncrementQuantity, handleDecrementQuantity } = useCart(
    item.product.id,
  );

  return (
    <div className="inline-flex h-10 items-center overflow-hidden rounded-sm border border-primary/30">
      <button
        type="button"
        aria-label={t("decreaseQuantity", { product: item.product.title_en })}
        onClick={handleDecrementQuantity}
        disabled={item.quantity <= 1}
        className="flex size-10 items-center justify-center text-primary transition-colors enabled:hover:bg-product-card-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span
        className="min-w-10 px-2 text-center text-sm font-medium tabular-nums"
        aria-live="polite"
      >
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label={t("increaseQuantity", { product: item.product.title_en })}
        onClick={handleIncrementQuantity}
        className="disabled:opacity-40 disabled:cursor-not-allowed flex size-10 items-center justify-center text-primary transition-colors enabled:hover:bg-product-card-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
        disabled={!!item.product.stock && item.quantity >= item.product.stock}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}