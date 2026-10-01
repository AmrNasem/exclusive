import type { HomePageData } from "@/lib/data/home";
import HeroSection from "./hero/hero";
import BestSellingSection from "./best-selling";
import Banner from "./banner/banner";
import ExploreProductsSection from "./explore-products";
import BrowseCategoriesSection from "./browse-by-categories";
import FlashSalesSection from "./flash-sales/flash-sales";
import NewArrivalsSection from "./new-arrivals/new-arrivals";
import ProsSection from "./pros-section";

export default function HomePage({ data }: { data: HomePageData }) {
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
