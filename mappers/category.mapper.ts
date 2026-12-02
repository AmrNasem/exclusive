import { CategorySummary } from "@/lib/data/home";
import { englishToArabic } from "@/lib/utils";
import { DummyCategory } from "@/types/data.type";

export async function toNormalizedCategory({
  name,
  ...category
}: { name: string } & Omit<DummyCategory, "name">): Promise<CategorySummary> {
  let name_ar;
  try {
    name_ar = await englishToArabic(name);
  } catch {
    console.log("Failed to translate category!");
    name_ar = name;
  }
  return {
    ...category,
    name_en: name,
    name_ar,
    accent: "",
  };
}