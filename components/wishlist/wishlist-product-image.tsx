import { ProductCardSummary } from "@/lib/data/home";
import { Package } from "lucide-react";
import Image from "next/image";

function getImageSource(image: string): string | null {
  if (image.startsWith("/")) {
    return image;
  }

  try {
    const url = new URL(image);
    const allowedHosts = ["cdn.dummyjson.com", "fakestoreapi.com"];

    return url.protocol === "https:" && allowedHosts.includes(url.hostname)
      ? image
      : null;
  } catch {
    return null;
  }
}

export default function WishlistProductImage({
  product,
  title,
}: {
  product: ProductCardSummary;
  title: string;
}) {
  const image = getImageSource(product.image);

  return image ? (
    <Image
      src={image}
      alt={title}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 270px"
      className="object-contain p-5"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center">
      <Package aria-hidden="true" className="size-12 text-primary/35" />
    </div>
  );
}
