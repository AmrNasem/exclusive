import { getTranslations } from "next-intl/server";

export default async function HomeErrorFallback() {
  const t = await getTranslations("home.errorFallback");

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <h2 className="text-xl font-semibold">{t("title")}</h2>

      <p className="max-w-md text-gray-500">
        {t("description")}
      </p>
    </div>
  );
}