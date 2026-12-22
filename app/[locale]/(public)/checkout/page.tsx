import CheckoutBreadcrumb from "@/components/checkout/checkout-breadcrumb";
import CheckoutForm from "@/components/checkout/checkout-form";
import CheckoutFormProvider from "@/providers/checkout-form-provider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | Exclusive",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LocaleCheckoutPage() {
  return (
    <div className="container py-8 md:py-14">
      <CheckoutFormProvider>
        <CheckoutBreadcrumb />
        <CheckoutForm />
      </CheckoutFormProvider>
    </div>
  );
}
