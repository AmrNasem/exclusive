import { z } from "zod";

export type ShippingValidationMessages = {
  required: string;
  invalidEmail: string;
  invalidPhone: string;
};

export function createShippingAddressSchema(
  messages: ShippingValidationMessages,
) {
  return z.object({
    fullName: z.string().trim().min(1, messages.required),
    email: z
      .string()
      .trim()
      .min(1, messages.required)
      .email(messages.invalidEmail),
    phone: z
      .string()
      .trim()
      .min(1, messages.required)
      .regex(/^\+?[0-9\s().-]+$/, messages.invalidPhone)
      .refine((value) => {
        const digitCount = value.replace(/\D/g, "").length;
        return digitCount >= 7 && digitCount <= 15;
      }, messages.invalidPhone),
    address: z.string().trim().min(1, messages.required),
    city: z.string().trim().min(1, messages.required),
    postalCode: z.string().trim().optional(),
  });
}

export type ShippingAddress = z.infer<
  ReturnType<typeof createShippingAddressSchema>
>;
