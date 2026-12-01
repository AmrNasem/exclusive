import AboutBreadCrumb from "@/components/about/about-breadcrumb";
import Achievements from "@/components/about/achievements";
import Members from "@/components/about/members";
import OurStory from "@/components/about/our-story";
import ProsSection from "@/components/home/pros-section";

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
