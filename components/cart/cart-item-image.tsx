import { CartItem } from "@/types/cart.type";
import { Package } from "lucide-react";
import Image from "next/image";

export default function CartProductImage({ item, alt }: { item: CartItem; alt: string }) {
  return (
    <div className="relative flex size-14 bg-product-card-bg shrink-0 items-center justify-center overflow-hidden rounded-sm sm:size-16">
      {item.product.image ? (
        <Image
          src={item.product.image}
          alt={alt}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      ) : (
        <Package aria-hidden="true" className="size-8 text-primary/35" />
      )}
    </div>
  );
}