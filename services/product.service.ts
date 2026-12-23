import { API_URL } from "@/lib/constants";
import { ProductCardSummary } from "@/lib/data/home";
import { toProductCard } from "@/mappers/product.mapper";
import { DummyProduct, FetchResponse } from "@/types/data.type";

export async function fetchProductById(
  productId: string,
): Promise<FetchResponse<DummyProduct>> {
  try {
    const res = await fetch(`${API_URL}/product/${productId}`);
    if (!res.ok) throw new Error("Failed to fetch product");
    return { error: false, data: await res.json() };
  } catch {
    return { error: true, message: "Failed to fetch product" };
  }
}

export async function fetchProducts(
  autoTranslate = true,
): Promise<FetchResponse<ProductCardSummary[]>> {
  try {
    const res = await fetch(`${API_URL}/products?limit=100`);
    if (!res.ok) throw new Error("Failed to fetch product");
    const data: { products: DummyProduct[] } = await res.json();
    const mappedProducts = await Promise.all(
      data.products.map((p) => toProductCard(p, autoTranslate)),
    );

    return { error: false, data: mappedProducts };
  } catch (err) {
    return {
      error: true,
      message: err instanceof Error ? err.message : "Failed to fetch products",
    };
  }
}
