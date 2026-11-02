import { CheckoutPage } from "@/components/checkout/checkout-page";
import CheckoutFormProvider from "@/providers/checkout-form-provider";

export default function LocaleCheckoutPage() {
  return (
    <CheckoutFormProvider>
      <CheckoutPage />
    </CheckoutFormProvider>
  );
}
