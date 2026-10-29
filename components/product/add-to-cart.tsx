"use client";

import { Locale } from "@/i18n/routing";
import { Button } from "../ui/button";
import Counter from "./counter";
import useCart from "@/hooks/use-cart";
import { useState } from "react";

function AddToCart({
  locale,
  stock,
  productId,
}: {
  locale: Locale;
  stock?: number;
  productId: string;
}) {
  const { handleAddToCart } = useCart(productId);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <Counter max={stock} value={quantity} setValue={setQuantity} />
      <Button
        onClick={() => handleAddToCart(quantity)}
        variant="secondary"
        size="md"
        className="min-w-37.5 cursor-pointer"
      >
        {locale === "ar" ? "أضف إلى السلة" : "Add to cart"}
      </Button>{" "}
    </>
  );
}

export default AddToCart;
