import { getTranslations } from "next-intl/server";
import Image from "next/image";

async function OurStory() {
  const t = await getTranslations("about");
  return (
    <div className="flex flex-col-reverse lg:grid grid-cols-2 items-center gap-10 my-12">
      <div className="mx-auto px-5 md:px-12 lg:px-15">
        <h1 className="text-[54px] mb-10 font-bold text-primary">
          {t("ourStory")}
        </h1>
        <div className="space-y-6">
          <p>{t("p1")}</p>
          <p>{t("p2")}</p>
        </div>
      </div>
      <div className="aspect-5/4 relative w-full">
        <Image
          fill
          sizes="(max-width: 1024px) 50vw, 100vw"
          src="/images/about/story.png"
          alt={t("imageAlt")}
          className="rounded-sm block"
        />
      </div>
    </div>
  );
}

export default OurStory;
