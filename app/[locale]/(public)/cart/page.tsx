import { CartPage } from "@/components/cart/cart-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart | Exclusive",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleCartPage() {
  return <CartPage />;
}
