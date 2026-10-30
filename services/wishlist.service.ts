import { toProductCard } from "@/mappers/product.mapper";
import { fetchProductById } from "./product.service";

export async function toggleProduct(productId: string) {
  // Toggle product to wishlist request here
  // ...

  // Walkaround approach
  const product = await fetchProductById(productId);
  if (product.error) {
    throw new Error(product.message || "Failed to fetch product");
  }
  return toProductCard(product.data);
}
