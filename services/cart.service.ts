import { toCartItem } from "@/mappers/cart.mapper";
import { fetchProductById } from "./product.service";

export async function addToCart(productId: string, quantity = 1) {
  // Real Add to Cart Logic
  // ...

  // Walkaround approach
  const product = await fetchProductById(productId);
  if (product.error) {
    throw new Error(product.message || "Failed to fetch product");
  }
  const cartItem = await toCartItem(product.data, quantity);
  return cartItem;
}

export async function removeFromCart(productId: string) {
  // Remove from Cart Logic
  // ...

  console.log(`Removed product of id ${productId} from Cart`);
  return true;
}

export async function incrementQuantityAction(productId: string) {
  // Remove from Cart Logic
  // ...

  console.log(`Incremented product of id ${productId} from Cart`);
  return true;
}

export async function decrementQuantityAction(productId: string) {
  // Remove from Cart Logic
  // ...

  console.log(`Decremented product of id ${productId} from Cart`);
  return true;
}
