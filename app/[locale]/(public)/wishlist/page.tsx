import { WishlistPage } from "@/components/wishlist/wishlist-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist | Exclusive",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleWishlistPage() {
  return <WishlistPage />;
}
