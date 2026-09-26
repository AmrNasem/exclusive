import { getTranslations } from "next-intl/server";

export default async function LocaleHomePage() {
  const t = await getTranslations("home");

  return (
    <div className="container py-12">
      <div className="rounded-lg border border-[#e5e5e5] bg-[#f5f5f5] p-8 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d37643]">
          {t("phase")}
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.06em] text-[#202c46]">
          {t("title")}
        </h1>
        <p className="mt-3 text-base text-[#202c46]/70">{t("description")}</p>
      </div>
    </div>
  );
}
