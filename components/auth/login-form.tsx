"use client";

import { Input } from "../ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
// import { useRouter } from "@/i18n/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AuthServiceError } from "@/services/auth.service";
import type { LoginCredentials } from "@/types/auth.type";
import { loginAction } from "@/actions/auth";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const { success } = useToast();
  const t = useTranslations("Auth");
  const {setSession} = useAuth();
  const schema = z.object({
    username: z.string().min(1, t("usernameRequired")),
    password: z.string().min(1, t("passwordRequired")),
  });
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "emilys",
      password: "emilyspass",
      expiresInMins: 30,
    },
  });

  async function onSubmit(credentials: LoginCredentials) {
    setFormError(null);

    try {
      const session = await loginAction(credentials);
      if (!session.success)
        throw new AuthServiceError(session.error || "unexpectedError");

      setSession(session.data);
      success(t("loginSuccess"));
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
        {t("login.title")}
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
            autoComplete="username"
            id="username"
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "username-error" : undefined}
            placeholder={t("login.username")}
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
            placeholder={t("login.password")}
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
            className="min-w-37.5"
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
            {isSubmitting ? t("login.submitting") : t("login.submit")}
          </Button>
          <Link className="text-sm text-secondary" href="">
            {t("login.forgotPassword")}
          </Link>
        </div>
      </form>
      <p className="mt-8 text-[13px] text-center text-primary/70">
        {t("login.noAccount")}{" "}
        <Link
          className="font-medium text-secondary underline-offset-4 hover:underline"
          href="/sign-up"
        >
          {t("login.signUp")}
        </Link>
      </p>
    </div>
  );
}

export default LoginForm;
