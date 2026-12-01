import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ReactNode } from "react";

export default async function AuthWrapper({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getTranslations("Auth");

  return (
    <section className="min-h-dvh lg:flex w-full gap-4 py-2 sm:py-12 justify-between items-center lg:gap-8 lg:py-4">
      <div className="relative aspect-square mx-auto lg:mx-0 grow max-w-210">
        <Image
          src="/images/auth.png"
          alt={t("productImageAlt")}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          className="block h-full w-full inset-s-0 object-contain"
        />
      </div>
      {children}
    </section>
  );
}
