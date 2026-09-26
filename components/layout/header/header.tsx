"use client";

import { Heart, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import NavLinks from "./nav-links";
import PreHeader from "./pre-header";
import SearchBar from "./search-bar";

export function SiteHeader() {
  const t = useTranslations("common");

  return (
    <header className="bg-white text-[#202c46]">
      <PreHeader />
      <div className="border-b border-[#e5e5e5]">
        <div className="flex container items-center justify-between gap-5 px-4 py-4 sm:px-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-[0.5px] text-primary font-inter"
            aria-label={t("brandHome")}
          >
            Exclusive
          </Link>

          <NavLinks />

          <div className="flex items-center gap-3 sm:gap-4">
            <SearchBar />
            <button
              type="button"
              aria-label={t("wishlist")}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-[#f5f5f5]"
            >
              <Heart className="size-5" />
            </button>

            <button
              type="button"
              aria-label={t("cart")}
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-[#f5f5f5]"
            >
              <ShoppingCart className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
