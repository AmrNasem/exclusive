import useCart from "@/hooks/use-cart";
import { Locale } from "@/i18n/routing";
import { CartItem } from "@/types/cart.type";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import CartProductImage from "./cart-item-image";
import { formatPrice } from "@/lib/utils";
import CartQuantityControl from "./cart-quantity-control";
import { Trash2 } from "lucide-react";

export default function CartItemRow({ item }: { item: CartItem }) {
  const t = useTranslations("commerce");
  const locale = useLocale() as Locale;
  const { handleRemoveFromCart } = useCart(item.product.id);
  const title = locale === "ar" ? item.product.title_ar : item.product.title_en;
  const lineTotal = item.product.price * item.quantity;

  return (
    <li className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 shadow-md shadow-grey-border/50 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.8fr)_0.7fr_0.9fr_0.8fr_auto] lg:gap-6">
      <div className="flex min-w-0 items-center gap-4">
        <Link href={`/product/${item.product.id}`}>
          <CartProductImage item={item} alt={title} />
        </Link>
        <div className="min-w-0">
          <Link href={`/product/${item.product.id}`}>
            <h2 className="line-clamp-2 text-sm font-medium text-primary sm:text-base">
              {title}
            </h2>
          </Link>
          <p className="mt-1 text-xs text-primary/55">
            {item.product[`category_${locale}`]}
          </p>
          <p className="mt-2 text-sm font-medium text-primary lg:hidden">
            {formatPrice(item.product.price, locale)}
          </p>
        </div>
      </div>

      <p className="hidden text-sm font-medium text-primary lg:block">
        {formatPrice(item.product.price, locale)}
      </p>

      <div className="col-start-1 row-start-2 lg:col-auto lg:row-auto">
        <CartQuantityControl item={item} />
      </div>

      <div className="col-start-2 row-start-2 flex items-center justify-end gap-3 lg:col-auto lg:row-auto lg:justify-start">
        <span className="text-sm font-semibold tabular-nums text-primary">
          {formatPrice(lineTotal, locale)}
        </span>
        <button
          type="button"
          aria-label={t("removeItem", { product: title })}
          onClick={handleRemoveFromCart}
          className="flex size-10 items-center justify-center cursor-pointer rounded-sm text-primary/55 transition-colors hover:bg-error-50 hover:text-error-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error-600"
        >
          <Trash2 aria-hidden="true" className="size-4" />
        </button>
      </div>
    </li>
  );
}
