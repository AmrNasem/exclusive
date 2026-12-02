import Banner from "@/components/home/banner/banner";
import BestSellingSection from "@/components/home/best-selling";
import BrowseCategoriesSection from "@/components/home/browse-by-categories";
import HomeErrorFallback from "@/components/home/error-fallback";
import ExploreProductsSection from "@/components/home/explore-products";
import FlashSalesSection from "@/components/home/flash-sales/flash-sales";
import HeroSection from "@/components/home/hero/hero";
import NewArrivalsSection from "@/components/home/new-arrivals/new-arrivals";
import ProsSection from "@/components/home/pros-section";
import { fetchCategories } from "@/services/category.service";
import { fetchProducts } from "@/services/product.service";

export default async function LocaleHomePage() {
  const [products, categories] = await Promise.all([
    fetchProducts(), fetchCategories()
  ]);
  console.log("HOMEPAGE: ", products, categories)
  if (products.error) return <HomeErrorFallback />;

  const first4Products = products.data.slice(0, 4);
  const heroProducts = products.data.slice(0, 3);

  return (
    <div className="container space-y-12 pb-10 md:space-y-16 md:pb-14">
      <HeroSection heroProducts={heroProducts} categories={!categories.error ?categories.data : null} />
      <FlashSalesSection products={products.data} />
      {
        !categories.error &&
      <BrowseCategoriesSection categories={categories.data} />
      }
      <BestSellingSection products={first4Products} />
      <Banner />
      <ExploreProductsSection products={products.data} />
      <NewArrivalsSection products={first4Products} />
      <ProsSection />
    </div>
  );
}
