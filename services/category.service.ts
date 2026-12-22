import { API_URL } from "@/lib/constants";
import { CategorySummary } from "@/lib/data/home";
import { toNormalizedCategory } from "@/mappers/category.mapper";
import { DummyCategory, FetchResponse } from "@/types/data.type";

export async function fetchCategories(autoTranslate = true): Promise<
  FetchResponse<CategorySummary[]>
> {
  try {
    const res = await fetch(`${API_URL}/products/categories`);
    if (!res.ok) throw new Error("Failed to fetch product");
    const data: DummyCategory[] = await res.json();
    const normalizedCategories = await Promise.all(
      data.map(c => toNormalizedCategory(c, autoTranslate)),
    );

    return { error: false, data: normalizedCategories };
  } catch (err) {
    return {
      error: true,
      message: err instanceof Error ? err.message : "Failed to fetch products",
    };
  }
}
