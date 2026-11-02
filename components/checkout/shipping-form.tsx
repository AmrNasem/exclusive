"use client";

import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import useCheckoutForm from "@/hooks/use-checkout-form";
import { useTranslations } from "next-intl";
import { ShippingAddress } from "@/lib/commerce/shipping-schema";

const fields: {
  name: keyof ShippingAddress;
  label: string;
  type: string;
  autoComplete: string;
  required?: boolean;
}[] = [
  {
    name: "fullName",
    label: "fullName",
    type: "text",
    autoComplete: "name",
    required: true,
  },
  {
    name: "email",
    label: "email",
    type: "email",
    autoComplete: "email",
    required: true,
  },
  {
    name: "phone",
    label: "phone",
    type: "tel",
    autoComplete: "tel",
    required: true,
  },
  {
    name: "address",
    label: "address",
    type: "text",
    autoComplete: "address-line1",
    required: true,
  },
  {
    name: "city",
    label: "city",
    type: "text",
    autoComplete: "address-level2",
    required: true,
  },
  {
    name: "postalCode",
    label: "postalCode",
    type: "text",
    autoComplete: "postal-code",
  },
];

export function ShippingForm() {
  const t = useTranslations("commerce.checkoutForm");
  const { register, errors } = useCheckoutForm();

  return (
    <div className="space-y-8">
      <div className="space-y-8">
        {fields.map((field) => {
          const fieldError = errors[field.name];
          const error =
            typeof fieldError?.message === "string"
              ? fieldError.message
              : undefined;
          const errorId = `${field.name}-error`;

          return (
            <FormField
              key={field.name}
              id={field.name}
              label={t(field.label)}
              required={field.required}
              error={error}
              errorId={errorId}
              className="space-y-2"
              labelClassName="text-base font-normal leading-6 text-black/40"
            >
              <Input
                {...register(field.name)}
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={cn(
                  "h-12.5 rounded-sm border-0 bg-product-card-bg px-4 text-base focus-visible:ring-primary/20",
                  error && "border border-secondary",
                )}
              />
            </FormField>
          );
        })}
      </div>
    </div>
  );
}
