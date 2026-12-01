import { Phone, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function ContactInfo() {
  const t = await getTranslations("contact.info");
  return (
    <div className="w-full rounded-sm bg-white px-9.5 py-11 shadow-[0_1px_5px_rgba(0,0,0,0.1)]">
      {/* Call Us */}
      <section>
        <div className="mb-6 flex items-center gap-4.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E84545] text-white">
            <Phone size={24} strokeWidth={1.8} />
          </div>

          <h2 className="text-lg font-medium text-black">{t("callUs")}</h2>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-black">
          <p>{t("available")}</p>

          <p>
            {t("phone")}: <a href="tel:+8801611112222">+8801611112222</a>
          </p>
        </div>
      </section>

      <hr className="my-8.5 border-t border-[#A3A3A3]" />

      {/* Write To Us */}
      <section>
        <div className="mb-6 flex items-center gap-4.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E84545] text-white">
            <Mail size={24} strokeWidth={1.8} />
          </div>

          <h2 className="text-lg font-medium text-black">{t("writeUs")}</h2>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-black">
          <p>{t("fill")}</p>

          <p>
            {t("emails")}:{" "}
            <a href="mailto:customer@exclusive.com">customer@exclusive.com</a>
          </p>

          <p>
            {t("emails")}:{" "}
            <a href="mailto:support@exclusive.com">support@exclusive.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
