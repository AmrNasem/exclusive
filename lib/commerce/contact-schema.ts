import { z } from "zod";
import { ShippingValidationMessages } from "./shipping-schema";

type ContactValidationMessages = ShippingValidationMessages;

export function createContactSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z.string().trim().min(1, messages.required),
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
    message: z.string().trim().min(1, messages.required),
  });
}
