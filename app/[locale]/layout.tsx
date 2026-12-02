import { Locale, routing } from "@/i18n/routing";
import { CommerceStoreHydrator } from "@/components/layout/commerce-store-hydrator";
import { notFound } from "next/navigation";

export default async function LocaleLayout({
  params,
  children,
}: {
  params: Promise<{ locale: Locale }>;
  children: React.ReactNode;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  return (
    <>
      <CommerceStoreHydrator />
      <div className="flex min-h-screen flex-col">{children}</div>
    </>
  );
}
