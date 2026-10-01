import HomePage from "@/components/home/home-page";
import { fetchHomePageData, getFallbackHomePageData } from "@/lib/data/home";

export default async function LocaleHomePage() {
  const data = await fetchHomePageData().catch(() => getFallbackHomePageData());

  return <HomePage data={data} />;
}
