import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";

function MoveAllToCart({ isReady }: { isReady: boolean }) {
  const locale = useLocale();
  const t = useTranslations("commerce");
  const feedbackT = useTranslations("messages.wishlist");
  const addItem = useCartStore((state) => state.addItem);
  const items = useWishlistStore((state) => state.items);
  const clearItems = useWishlistStore((state) => state.clearItems);
  const { success } = useToast();

  function handleMoveAllToCart() {
    if (!isReady) {
      return;
    }
    // API Request Here

    items.forEach((item) => addItem({ product: item, quantity: 1 }));
    clearItems();
    success(feedbackT("success.moveAllToCart"));
  }

  return (
    <Button
      variant="outline"
      onClick={handleMoveAllToCart}
      className="cursor-pointer hover:bg-transparentinline-flex min-h-11 items-center gap-2 rounded-sm border border-primary/40 px-6 text-sm font-medium text-primary transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      {t("moveAllToCart")}
      <ArrowRight
        className={locale === "ar" ? "rotate-180" : ""}
        aria-hidden="true"
      />
    </Button>
  );
}

export default MoveAllToCart;
