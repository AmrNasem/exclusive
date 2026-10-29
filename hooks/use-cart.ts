import { useCartStore } from "@/lib/commerce/cart-store";
import {
  addToCart,
  decrementQuantityAction,
  incrementQuantityAction,
  removeFromCart,
} from "@/services/cart.service";
import { useToast } from "./use-toast";
import { useTranslations } from "next-intl";

function useCart(productId: string) {
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const incrementQuantity = useCartStore((state) => state.incrementQuantity);
  const decrementQuantity = useCartStore((state) => state.decrementQuantity);
  const { success, error } = useToast();
  const t = useTranslations("messages.cart");

  async function handleAddToCart(quantity = 1) {
    try {
      const cartItem = await addToCart(productId, quantity);
      addItem(cartItem);
      success(t("success.add"));
    } catch (err) {
      error(t("error.add"));
      console.log(err);
    }
  }

  async function handleRemoveFromCart() {
    try {
      const res = await removeFromCart(productId);
      if (!res) throw new Error(t("error.remove"));
      removeItem(productId);
      success(t("success.remove"));
    } catch (err) {
      error(t("error.remove"));
      console.log(err);
    }
  }

  async function handleIncrementQuantity() {
    try {
      const res = await incrementQuantityAction(productId);
      if (!res) throw new Error(t("error.increment"));
      incrementQuantity(productId);
    } catch (err) {
      error(t("error.increment"));
      console.log(err);
    }
  }

  async function handleDecrementQuantity() {
    try {
      const res = await decrementQuantityAction(productId);
      if (!res) throw new Error(t("error.decrement"));
      decrementQuantity(productId);
    } catch (err) {
      error(t("error.decrement"));
      console.log(err);
    }
  }

  return {
    handleAddToCart,
    handleRemoveFromCart,
    handleIncrementQuantity,
    handleDecrementQuantity,
  };
}

export default useCart;
