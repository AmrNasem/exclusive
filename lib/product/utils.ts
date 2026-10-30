import { ProductCardSummary } from "../data/home";

export function isProductSnapshot(value: unknown): value is ProductCardSummary {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const product = value as Partial<ProductCardSummary>;

  return (
    typeof product.id === "string" &&
    product.id.length > 0 &&
    typeof product.title_en === "string" &&
    typeof product.title_ar === "string" &&
    typeof product.description_en === "string" &&
    typeof product.description_ar === "string" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    typeof product.category_en === "string" &&
    typeof product.category_ar === "string" &&
    typeof product.image === "string" &&
    typeof product.rating === "object" &&
    product.rating !== null &&
    typeof product.rating.rate === "number" &&
    Number.isFinite(product.rating.rate) &&
    typeof product.rating.count === "number" &&
    Number.isFinite(product.rating.count)
  );
}