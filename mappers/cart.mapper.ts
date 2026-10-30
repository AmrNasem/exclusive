import { DummyProduct } from "@/types/data.type";
import { toProductCard } from "./product.mapper";
import { CartItem } from "@/types/cart.type";

export async function toCartItem(
  product: DummyProduct,
  quantity = 1,
): Promise<CartItem> {
  return {
    product: await toProductCard(product),
    quantity,
  };
}
