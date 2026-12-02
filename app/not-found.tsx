import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header/header";
import NotFoundBreadCrumb from "@/components/not-found/not-found-breadcrumb";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <>
      <SiteHeader />
      <NotFoundBreadCrumb />
      <div className="flex justify-center items-center flex-col gap-12 py-20">
        <h1 className="text-[100px] font-bold">{t("title")}</h1>
        <p>{t("description")}</p>
        <Button href="/" variant="secondary" size="lg" className="my-12">
          {t("goBack")}
        </Button>
      </div>
      <SiteFooter />
    </>
  );
}

export default NotFound;
