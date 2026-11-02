"use client";

import { ShippingAddress } from "@/lib/commerce/shipping-schema";
import { CheckoutSummary } from "./checkout-summary";
import { ShippingForm } from "./shipping-form";
import ShippingReview from "./shipping-review";
import { submitOrder } from "@/services/order.service";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cart-store";
import { useState } from "react";
import { useTranslations } from "next-intl";
import useCheckoutForm from "@/hooks/use-checkout-form";
import { useRouter } from "next/navigation";

function CheckoutForm() {
  const t = useTranslations("commerce.checkoutForm");
  const feedbackT = useTranslations("messages.checkout");
  const { handleSubmit, paymentMethod, setIsSubmitting } = useCheckoutForm();
  const [isReviewing, setIsReviewing] = useState(false);
  const [shippingAddress, setShippingAddress] =
    useState<ShippingAddress | null>(null);
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();
  const { success, error } = useToast();

  async function handleSubmitOrder(address: ShippingAddress) {
    if (!isReviewing) {
      setShippingAddress(address);
      setIsReviewing(true);
      return;
    }

    try {
      setIsSubmitting(true);
      await submitOrder({
        address,
        paymentMethod,
        orderItems: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      });
      clearCart();
      success(feedbackT("success.placeOrder"));
      router.push("/cart");
    } catch (err) {
      error(feedbackT("error.placeOrder"));
      console.log("Failed to place order: ", err);
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <form
      className="mt-20 grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-43.25"
      aria-live="polite"
      id="shipping-address-form"
      noValidate
      onSubmit={handleSubmit(handleSubmitOrder)}
    >
      <div>
        <h1 className="font-inter mb-12 text-[36px] font-medium leading-7.5 tracking-[1.44px] text-black">
          {isReviewing ? t("reviewTitle") : t("billingDetails")}
        </h1>
        {isReviewing && shippingAddress ? (
          <ShippingReview
            shippingAddress={shippingAddress}
            setIsReviewing={setIsReviewing}
          />
        ) : (
          <ShippingForm />
        )}
      </div>

      <div className="lg:pt-7.5">
        <CheckoutSummary isReviewing={isReviewing} />
      </div>
    </form>
  );
}

export default CheckoutForm;
