"use client";

import { cn } from "@/lib/utils";
import { FormField } from "../ui/form-field";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { useTranslations } from "use-intl";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { createContactSchema } from "@/lib/commerce/contact-schema";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const fields: {
  name: keyof ContactFormData;
  label: string;
  type: string;
  autoComplete: string;
  required?: boolean;
}[] = [
  {
    name: "name",
    label: "name",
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
];

const defaultValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function ContactForm({ className }: { className?: string }) {
  const t = useTranslations("contact.form");

  const schema = createContactSchema({
    required: t("validation.required"),
    invalidEmail: t("validation.invalidEmail"),
    invalidPhone: t("validation.invalidPhone"),
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ContactFormData>({
    defaultValues,
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = (data: ContactFormData) => {
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "space-y-10 p-10 shadow-[0_1px_5px_rgba(0,0,0,0.1)] rounded-sm",
        className,
      )}
    >
      <div className="flex gap-5">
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
              required={field.required}
              error={error}
              errorId={errorId}
              className="space-y-2"
              labelClassName="text-base font-normal leading-6 text-black/40 flex-1"
            >
              <Input
                {...register(field.name)}
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={t(field.label)}
                autoComplete={field.autoComplete}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={cn(
                  "peer h-12.5 rounded-sm border-0 bg-product-card-bg px-4 text-base focus-visible:ring-primary/20 w-full",
                  error && "border border-secondary",
                )}
              />
            </FormField>
          );
        })}
      </div>
      <FormField
        id="message"
        error={errors.message?.message}
        errorId="message-error"
        className="space-y-2"
        labelClassName="text-base font-normal leading-6 text-black/40"
      >
        <textarea
          {...register("message")}
          id="message"
          placeholder={t("message")}
          name="message"
          rows={8}
          className={cn(
            "border-black/10 px-3 py-2 transition-shadow placeholder:text-primary/40 focus-visible:ring disabled:cursor-not-allowed disabled:opacity-50 rounded-sm border-0 bg-product-card-bg p-4 text-base focus-visible:ring-primary/20 w-full outline-none",
            errors.message?.message && "border border-secondary",
          )}
        ></textarea>
      </FormField>

      <Button
        variant="secondary"
        size="lg"
        disabled={!isValid}
        className="text-sm block ms-auto rounded-sm disabled:opacity-50 disabled:hover:bg-secondary"
      >
        {t("submit")}
      </Button>
    </form>
  );
}

export default ContactForm;
