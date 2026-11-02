import CheckoutBreadcrumb from "@/components/checkout/checkout-breadcrumb";
import CheckoutForm from "@/components/checkout/checkout-form";
import CheckoutFormProvider from "@/providers/checkout-form-provider";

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
