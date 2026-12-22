import AboutBreadCrumb from "@/components/about/about-breadcrumb";
import Achievements from "@/components/about/achievements";
import Members from "@/components/about/members";
import OurStory from "@/components/about/our-story";
import ProsSection from "@/components/home/pros-section";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    locale,
    path: "/about",
    title: locale === "ar" ? "من نحن" : "About Us",
    description:
      locale === "ar"
        ? "تعرف على قصة Exclusive ورؤيتنا وخدماتنا."
        : "Learn about Exclusive's story, mission, and services.",
  });
}

export default function LocaleAboutPage() {
  return (
    <div className="space-y-12 py-10 md:space-y-16 md:pb-14">
      <AboutBreadCrumb />
      <OurStory />
      <Achievements />
      <Members />
      <ProsSection />
    </div>
  );
}
