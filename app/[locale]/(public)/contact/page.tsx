import { getTranslations } from "next-intl/server";

export default async function LocaleContactPage() {
  const t = await getTranslations("contact");

  return (
    <div className="mx-auto w-full max-w-[1170px] px-4 py-12 sm:px-0">
      <div className="rounded-[12px] border border-[#e5e5e5] bg-[#f5f5f5] p-8 text-center">
        <h1 className="text-3xl font-bold tracking-[-0.06em] text-[#202c46]">
          {t("title")}
        </h1>
        <p className="mt-3 text-base text-[#202c46]/70">{t("description")}</p>
      </div>
    </div>
  );
}
