import { CheckoutFormCtx, CheckoutFormProvider } from "@/providers/checkout-form-provider";
import { useContext } from "react";

function useCheckoutForm() {
  const ctx = useContext<CheckoutFormProvider | null>(CheckoutFormCtx);
  if (!ctx)
    throw new Error(
      "Checkout Form Context must be used within a CheckoutFormProvider",
    );
  return ctx;
}

export default useCheckoutForm;
