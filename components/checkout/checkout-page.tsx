"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { CheckoutSummary } from "./checkout-summary";
import { ShippingForm } from "./shipping-form";
import useCheckoutForm from "@/hooks/use-checkout-form";
import { submitOrder } from "@/services/order.service";
import { useCartStore } from "@/store/cart-store";
import { ShippingAddress } from "@/lib/commerce/shipping-schema";
import { useToast } from "@/hooks/use-toast";

export function CheckoutPage() {
  const t = useTranslations("commerce.checkoutForm");
  const commerceT = useTranslations("commerce");
  const feedbackT = useTranslations("messages.checkout");
  const navT = useTranslations("nav");
  const { handleSubmit, paymentMethod, setIsSubmitting } = useCheckoutForm();
  const items = useCartStore((state) => state.items);
  const { success, error } = useToast();

  async function handleSubmitOrder(address: ShippingAddress) {
    try {
      // Submit Request here
      setIsSubmitting(true);
      await submitOrder({
        address,
        paymentMethod,
        orderItems: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      });
      success(feedbackT("success.placeOrder"))
    } catch (err) {
      error(feedbackT("error.placeOrder"))
      console.log("Failed to place order: ", err);
    }
    setIsSubmitting(false);
  }

  return (
    <div className="container py-8 md:py-14">
      <nav aria-label={t("breadcrumb")} className="text-sm leading-5.25">
        <ol className="flex flex-wrap items-center gap-3">
          <li>
            <Link
              href="/"
              className="text-black/50 transition-colors hover:text-black"
            >
              {navT("home")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-black/30">
            /
          </li>
          <li>
            <Link
              href="/cart"
              className="text-black/50 transition-colors hover:text-black"
            >
              {commerceT("cart")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-black/30">
            /
          </li>
          <li aria-current="page" className="text-black">
            {commerceT("checkout")}
          </li>
        </ol>
      </nav>

      <form
        className="mt-20 grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-43.25"
        aria-live="polite"
        id="shipping-address-form"
        noValidate
        onSubmit={handleSubmit(handleSubmitOrder)}
      >
        <div>
          <h1 className="font-inter mb-12 text-[36px] font-medium leading-7.5 tracking-[1.44px] text-black">
            {t("billingDetails")}
          </h1>
          <ShippingForm />
        </div>

        <div className="lg:pt-7.5">
          <CheckoutSummary />
        </div>
      </form>
    </div>
  );
}
