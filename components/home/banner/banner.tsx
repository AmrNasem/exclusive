import Image from "next/image";
import { Button } from "../../ui/button";
import { getTranslations } from "next-intl/server";
import BannerCountdown from "./banner-countdown";

export default async function Banner() {
  const t = await getTranslations("home.banner");

  return (
    <section className="overflow-hidden rounded-md bg-[#0D0D0D] px-6 py-10 text-white md:px-12">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-10">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-button-green">
            {t("badge")}
          </div>
          <h2 className="max-w-md text-3xl font-semibold tracking-wide leading-tight md:text-5xl">
            {t("title")}
          </h2>
          <div
            className="flex items-center gap-2"
            role="timer"
            aria-label="Flash deals countdown timer"
          >
            <BannerCountdown />
          </div>
          <Button
            variant="green"
            size="sm"
            className="rounded-sm leading-6 text-md font-medium py-8 px-12"
          >
            {t("cta")}
          </Button>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-0 rounded-full bg-[#D9D9D9]/30 blur-3xl" />
          <Image
            src="/images/speaker.png"
            alt="Wireless headphones"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>
    </section>
  );
}
