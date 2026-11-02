"use client";

import { createShippingAddressSchema } from "@/lib/commerce/shipping-schema";
import { ShippingAddress } from "@/types/order.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { createContext, Dispatch, SetStateAction, useState } from "react";
import { FieldErrors, useForm, UseFormHandleSubmit, UseFormRegister } from "react-hook-form";

export type CheckoutFormProvider = {
  paymentMethod: "bank" | "cash";
  setPaymentMethod: Dispatch<
    SetStateAction<CheckoutFormProvider["paymentMethod"]>
  >;
  register: UseFormRegister<ShippingAddress>;
  handleSubmit: UseFormHandleSubmit<ShippingAddress, ShippingAddress>;
  errors: FieldErrors<ShippingAddress>;
  isSubmitting: boolean;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
};

export const CheckoutFormCtx = createContext<CheckoutFormProvider | null>(null);

const defaultValues: ShippingAddress = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

export default function CheckoutFormProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [paymentMethod, setPaymentMethod] =
    useState<CheckoutFormProvider["paymentMethod"]>("cash");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = useTranslations("commerce.checkoutForm");

  const schema = createShippingAddressSchema({
    required: t("validation.required"),
    invalidEmail: t("validation.invalidEmail"),
    invalidPhone: t("validation.invalidPhone"),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingAddress>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  return (
    <CheckoutFormCtx.Provider value={{ paymentMethod, setPaymentMethod, register, handleSubmit, errors, isSubmitting, setIsSubmitting }}>
      {children}
    </CheckoutFormCtx.Provider>
  );
}
