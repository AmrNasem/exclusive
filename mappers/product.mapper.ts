import { ProductCardSummary } from "@/lib/data/home";
import { englishToArabic } from "@/lib/utils";
import { DummyProduct } from "@/types/data.type";

export async function toProductCard(
  product: DummyProduct,
  autoTranslate = true,
): Promise<ProductCardSummary> {
  let title_ar = product.title,
    description_ar = product.description,
    category_ar = product.category;
    
  if (autoTranslate) {
    try {
      [title_ar, description_ar, category_ar] = await Promise.all([
        englishToArabic(product.title),
        englishToArabic(product.description),
        englishToArabic(product.category),
      ]);
    } catch (err) {
      console.log("Failed to translate product! ", err);
      [title_ar, description_ar, category_ar] = [
        product.title,
        product.description,
        product.category,
      ];
    }
  }

  return {
    id: String(product.id),
    title_en: product.title,
    title_ar,
    price: Number(product.price.toFixed(2)),
    oldPrice: Number(
      (product.price / (1 - product.discountPercentage / 100)).toFixed(2),
    ),
    stock: product.stock,
    discountPercentage: product.discountPercentage,
    description_en: product.description,
    description_ar,
    category_en: product.category,
    category_ar,
    image: product.thumbnail,
    rating: {
      rate: Number(product.rating.toFixed(1)),
      count: product.reviews.length,
    },
  };
}
