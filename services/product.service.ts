import { API_URL } from "@/lib/constants";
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
