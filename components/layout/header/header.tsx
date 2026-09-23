"use client";

import { ChevronDown, Heart, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import NavLinks from "./nav-links";

export function SiteHeader() {
  return (
    <header className="bg-white text-[#202c46]">
      <div className="bg-black text-white">
        <div className="flex sh-12 py-1 min-h-12 container items-center justify-between gap-4 px-4 sm:px-5">
          <div className="flex flex-1 items-center justify-center gap-2 text-center sm:gap-4">
            <p className="text-[12px] font-normal leading-5 text-white sm:text-[14px]">
              Summer Sale For All Swim Suits And Free Express Delivery - OFF
              50%!
            </p>
            <button className="text-[12px] font-semibold underline underline-offset-2 sm:text-[14px]">
              ShopNow
            </button>
          </div>

          <select className="inline-flex items-center gap-1 text-[12px] font-medium sm:text-[14px]">
            <option className="text-primary">English</option>
            <option className="text-primary">Arabic</option>
          </select>
        </div>
      </div>

      <div className="border-b border-[#e5e5e5]">
        <div className="flex container items-center justify-between gap-5 px-4 py-4 sm:px-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-[0.5px] text-primary font-inter"
            aria-label="Exclusive home"
          >
            Exclusive
          </Link>

          <NavLinks />

          <div className="flex items-center gap-3 sm:gap-4">
            <label className="h-10 items-center gap-2 rounded bg-[#f5f5f5] px-3 text-[#7d7d7d] flex">
              <input
                type="text"
                aria-label="Search products"
                placeholder="What are you looking for?"
                className="w-full bg-transparent text-sm text-[#202c46] placeholder:text-[#7d7d7d] focus:outline-none"
              />
              <Search className="size-4 text-primary" />
            </label>

            <button
              type="button"
              aria-label="Wishlist"
              className="flex size-8 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-[#f5f5f5]"
            >
              <Heart className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Cart"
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
