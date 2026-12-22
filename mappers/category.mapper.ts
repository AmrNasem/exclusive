import { CategorySummary } from "@/lib/data/home";
import { englishToArabic } from "@/lib/utils";
import { DummyCategory } from "@/types/data.type";

export async function toNormalizedCategory(
  { name, ...category }: { name: string } & Omit<DummyCategory, "name">,
  autoTranslate = true,
): Promise<CategorySummary> {
  let name_ar = name;

  if (autoTranslate) {
    try {
      name_ar = await englishToArabic(name);
    } catch (err) {
      console.log("Failed to translate category! ", err);
      name_ar = name;
    }
  }

  return {
    ...category,
    name_en: name,
    name_ar,
    accent: "",
  };
}
