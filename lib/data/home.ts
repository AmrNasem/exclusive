import { DummyCategory, DummyProduct } from "@/types/data.type";
import { englishToArabic } from "../utils";
import { toProductCard } from "@/mappers/product.mapper";
import { API_URL } from "../constants";

export type ProductCardSummary = {
  id: string;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  stock?: number;
  price: number;
  oldPrice?: number;
  discountPercentage: number;
  category_en: string;
  category_ar: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export type CategorySummary = Omit<DummyCategory, "name"> & {
  name_en: string;
  name_ar: string;
  accent: string;
};

export type HomePageData = {
  products: ProductCardSummary[];
  categories: CategorySummary[];
  featuredProducts: ProductCardSummary[];
};

// export type HomePageData = {
//   heroProducts: ProductCardSummary[];
//   topCategories: CategorySummary[];
//   flashProducts: ProductCardSummary[];
//   flashEndDate?: Date;
//   categories: CategorySummary[];
//   bestSelling: ProductCardSummary[];
//   exploreProducts: ProductCardSummary[];
//   newArrival: ProductCardSummary[];
// };

const PRODUCT_API_URL = `${API_URL}/products?limit=100`;
const CATEGORY_API_URL = `${API_URL}/products/categories`;

// const categoryLabels: Record<string, string> = {
//   electronics: "Electronics",
//   jewelery: "Jewelry",
//   "men's clothing": "Men's Clothing",
//   "women's clothing": "Women's Clothing",
// };

// const categoryAccents: string[] = [
//   "bg-[#E7F0FF] text-[#1D4ED8]",
//   "bg-[#FFF1E6] text-[#C2410C]",
//   "bg-[#F3E8FF] text-[#7C3AED]",
//   "bg-[#FCE7F3] text-[#BE185D]",
// ];

// function normalizeCategory(category: string) {
//   return categoryLabels[category.toLowerCase()] ?? category;
// }

async function toNormalizedCategory(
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

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: 3600 } });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchHomePageData(
  autoTranslate = true,
): Promise<HomePageData> {
  const [products, categories] = await Promise.all([
    fetchJson<{ products: DummyProduct[] }>(PRODUCT_API_URL),
    fetchJson<DummyCategory[]>(CATEGORY_API_URL),
  ]);

  const mappedProducts = await Promise.all(
    products.products.map((p) => toProductCard(p, autoTranslate)),
  );
  const normalizedCategories = await Promise.all(
    categories.map((c) => toNormalizedCategory(c, autoTranslate)),
  );

  return {
    products: mappedProducts,
    categories: normalizedCategories,
    featuredProducts: mappedProducts.slice(0, 3),
  };
}

export function getFallbackHomePageData(): HomePageData {
  const fallbackProducts: ProductCardSummary[] = [
    {
      id: "1",
      title_en: "Wireless Headphones",
      title_ar: "سماعات لاسلكية",
      price: 129.99,
      oldPrice: 175.99,
      discountPercentage: 11,
      description_en: "Immersive sound with deep bass and all-day comfort.",
      description_ar: "Immersive sound with deep bass and all-day comfort.",
      category_en: "Electronics",
      category_ar: "إلكترونيات",
      image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
      rating: { rate: 4.8, count: 420 },
    },
    {
      id: "2",
      title_en: "Classic Leather Jacket",
      title_ar: "جاكت جلد كلاسيكي",
      price: 99.99,
      oldPrice: 129.99,
      discountPercentage: 11,
      description_en: "A tailored silhouette built for everyday wear.",
      description_ar: "A tailored silhouette built for everyday wear.",
      category_en: "Men's Clothing",
      category_ar: "ملابس رجالي",
      image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
      rating: { rate: 4.6, count: 280 },
    },
    {
      id: "3",
      title_en: "Modern Smart Watch",
      title_ar: "ساعة ذكية حديثة",
      price: 149.99,
      oldPrice: 199.99,
      discountPercentage: 11,
      description_en:
        "Track workouts, notifications, and daily health metrics.",
      description_ar:
        "Track workouts, notifications, and daily health metrics.",
      category_en: "Electronics",
      category_ar: "إلكترونيات",
      image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
      rating: { rate: 4.7, count: 195 },
    },
    {
      id: "4",
      title_en: "Minimalist Tote Bag",
      title_ar: "Minimalist Tote Bag",
      price: 54.99,
      oldPrice: 79.99,
      discountPercentage: 11,
      description_en: "Clean, versatile, and ready for daily essentials.",
      description_ar: "Clean, versatile, and ready for daily essentials.",
      category_en: "Women's Clothing",
      category_ar: "ملابس حريمي",
      image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_.jpg",
      rating: { rate: 4.5, count: 214 },
    },
  ];

  return {
    products: fallbackProducts,
    categories: [
      {
        url: "category/electronics",
        name_en: "Electronics",
        name_ar: "إلكترونيات",
        slug: "electronics",
        accent: "",
      },
      {
        url: "category/jewelery",
        name_en: "Jewelery",
        name_ar: "مجوهرات",
        slug: "jewelery",
        accent: "",
      },
      {
        url: "category/men-clothing",
        name_en: "Men's Clothing",
        name_ar: "ملابس رجالي",
        slug: "men-clothing",
        accent: "",
      },
      {
        url: "category/women-clothing",
        name_en: "Women's Clothing",
        name_ar: "ملابس حريمي",
        slug: "women-clothing",
        accent: "",
      },
    ],
    featuredProducts: fallbackProducts.slice(0, 3),
  };
}
