"use client";

import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AuthServiceError } from "@/services/auth.service";
import type { SignupCredentials } from "@/types/auth.type";
import { signupAction } from "@/actions/auth";
import { useAuth } from "@/hooks/use-auth";

function SignupForm() {
  const router = useRouter();
  const { success } = useToast();
  const t = useTranslations("Auth");
  const {setSession} = useAuth();
  const schema = z.object({
    name: z.string().min(1, t("nameRequired")),
    username: z.string().min(1, t("usernameRequired")),
    password: z.string().min(1, t("passwordRequired")),
  });
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupCredentials>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", username: "", password: "" },
  });

  async function onSubmit(credentials: SignupCredentials) {
    setFormError(null);

    try {
      const session = await signupAction(credentials);
      if (!session.success)
        throw new AuthServiceError(session.error || "unexpectedError");
      setSession(session.data);
      success(t("signupSuccess"));
      router.replace("/");
    } catch (error) {
      const message =
        error instanceof AuthServiceError
          ? t(error.message)
          : t("unexpectedError");

      setFormError(message);
    }
  }

  return (
    <div className="mx-auto py-2 px-10 max-w-110 my-10">
      <h1 className="text-3xl font-medium tracking-wider text-primary sm:text-4xl">
        {t("signup.title")}
      </h1>
      <p className="mt-3 text-sm text-primary sm:text-base">
        {t("description")}
      </p>

      <form
        className="mt-8 space-y-6"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-2">
          <Input
            autoComplete="name"
            id="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder={t("signup.name")}
            {...register("name")}
            className="bg-transparent border-0 focus-visible:ring-0 duration-150 border-b border-primary/20 focus:border-secondary rounded-none"
          />
          {errors.name && (
            <p className="text-sm text-secondary" id="name-error">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Input
            autoComplete="username"
            id="username"
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "username-error" : undefined}
            placeholder={t("signup.username")}
            {...register("username")}
            className="bg-transparent border-0 focus-visible:ring-0 duration-150 border-b border-primary/20 focus:border-secondary rounded-none"
          />
          {errors.username && (
            <p className="text-sm text-secondary" id="username-error">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Input
            autoComplete="current-password"
            id="password"
            type="password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            placeholder={t("signup.password")}
            {...register("password")}
            className="bg-transparent border-0 focus-visible:ring-0 duration-150 border-b border-primary/20 focus:border-secondary rounded-none"
          />
          {errors.password && (
            <p className="text-sm text-secondary" id="password-error">
              {errors.password.message}
            </p>
          )}
        </div>

        {formError && (
          <p className="text-sm text-secondary" role="alert" aria-live="polite">
            {formError}
          </p>
        )}

        <div className="flex items-center justify-between gap-3">
          <Button
            className="w-full"
            variant="secondary"
            type="submit"
            size="lg"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 animate-spin"
              />
            )}
            {isSubmitting ? t("signup.submitting") : t("signup.submit")}
          </Button>
        </div>
      </form>
      <p className="mt-8 text-[13px] text-center text-primary/70">
        {t("signup.haveAccount")}{" "}
        <Link
          className="font-medium text-secondary underline-offset-4 hover:underline"
          href="/login"
        >
          {t("signup.login")}
        </Link>
      </p>
    </div>
  );
}

export default SignupForm;
