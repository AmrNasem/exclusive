import Banner from "@/components/home/banner/banner";
import BestSellingSection from "@/components/home/best-selling";
import BrowseCategoriesSection from "@/components/home/browse-by-categories";
import ExploreProductsSection from "@/components/home/explore-products";
import FlashSalesSection from "@/components/home/flash-sales/flash-sales";
import HeroSection from "@/components/home/hero/hero";
import NewArrivalsSection from "@/components/home/new-arrivals/new-arrivals";
import ProsSection from "@/components/home/pros-section";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";

export default async function LocaleHomePage() {
  const data = await fetchHomePageData(); //.catch(() => getFallbackHomePageData());

  const products = data.products.slice(0, 4);

  return (
    <div className="container space-y-12 pb-10 md:space-y-16 md:pb-14">
      <HeroSection data={data} />
      <FlashSalesSection products={data.products} />
      <BrowseCategoriesSection categories={data.categories} />
      <BestSellingSection products={products} />
      <Banner />
      <ExploreProductsSection products={data.products} />
      <NewArrivalsSection products={products} />
      <ProsSection />
    </div>
  );
}
