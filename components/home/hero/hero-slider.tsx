"use client";

import { Button } from "@/components/ui/button";
import useSlider from "@/hooks/use-slider";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import Image from "next/image";

type HeroBanner = {
  image?: string;
  title: string;
  productName: string;
  logo?: string;
};

function HeroSlider({
  heroBanners,
  className,
  ctaLabel,
}: {
  heroBanners: HeroBanner[];
  className?: string;
  ctaLabel: string;
}) {
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useSlider({
    length: heroBanners.length,
  });
  const activeBanner = heroBanners[activeIndex] ?? heroBanners[0];

  if (!activeBanner) {
    return null;
  }

  return (
    <div
      className={cn("relative flex-1 overflow-hidden rounded-md", className)}
    >
      <div className="relative grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] bg-primary p-4 sm:p-6 lg:p-8">
        <div className="space-y-5">
          <div className="flex gap-6 items-center">
            {activeBanner.logo ? (
              <Image
                src={activeBanner.logo}
                alt="Brand logo"
                width={40}
                height={49}
                className="w-10 h-12.25"
              />
            ) : null}
            <p className="max-w-lg text-sm leading-6 text-product-card-bg md:text-base">
              {activeBanner.productName}
            </p>
          </div>
          <div className="space-y-3">
            <h1 className="max-w-md text-3xl font-semibold leading-tight text-product-card-bg md:text-5xl">
              {activeBanner.title}
            </h1>
          </div>
          <Button
            variant="ghost"
            className="rounded-md text-product-card-bg hover:bg-transparent cursor-pointer font-semibold"
          >
            <span className="border-b py-1">{ctaLabel}</span>
            <ArrowRight className={locale === "ar" ? "rotate-180" : ""} />
          </Button>
        </div>

        {activeBanner.image ? (
          <div className="size-full relative">
            <Image
              src={activeBanner.image}
              alt={activeBanner.productName}
              className="object-contain"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </div>
        ) : null}
      </div>

      {heroBanners.length > 1 ? (
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
          {heroBanners.map((banner, index) => (
            <button
              key={`${banner.productName}-${index}`}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "cursor-pointer h-3 w-3 rounded-full border border-white/70 transition-all",
                index === activeIndex ? "bg-white" : "bg-white/40",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default HeroSlider;
