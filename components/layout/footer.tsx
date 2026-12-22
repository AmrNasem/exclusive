import { Send } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import dynamic from "next/dynamic";
import { getLocale, getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    label: "Facebook",
    Value: dynamic(() => import("../icons/social/facebook")),
  },
  { label: "Twitter", Value: dynamic(() => import("../icons/social/twitter")) },
  {
    label: "Instagram",
    Value: dynamic(() => import("../icons/social/instagram")),
  },
  {
    label: "LinkedIn",
    Value: dynamic(() => import("../icons/social/linkedin")),
  },
];

export async function SiteFooter() {
  const t = await getTranslations("common");
  const locale = await getLocale();

  const footerColumns = [
    {
      title: t("support"),
      links: [
        "111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.",
        "exclusive@gmail.com",
        "+88015-88888-9999",
      ],
    },
    {
      title: t("account"),
      links: [
        t("myAccount"),
        t("loginRegister"),
        t("cart"),
        t("wishlist"),
        t("shop"),
      ],
    },
    {
      title: t("quickLink"),
      links: [t("privacyPolicy"), t("termsOfUse"), t("faq"), t("contact")],
    },
  ];

  return (
    <footer className="bg-primary text-footer-text">
      <div className="px-4 pb-6 pt-16 sm:px-0">
        <div className="space-y-10 container sm:grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4s pb-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
          <div className="min-w-37.5">
            <Link
              href="/"
              className="block mb-6 text-2xl font-bold tracking-[0.5px] text-footer-text font-inter"
              aria-label={t("brandHome")}
            >
              Exclusive
            </Link>

            <h3 className="text-xl mb-6 font-medium leading-7 text-footer-text">
              {t("subscribe")}
            </h3>
            <p className="mb-4 font-normal leading-6 text-footer-text/70">
              {t("firstOrder")}
            </p>

            <div className="flex gap-1 px-3 overflow-hidden max-w-75 rounded-sm border border-footer-text bg-transparent">
              <input
                type="email"
                aria-label={t("emailAddress")}
                placeholder={t("emailPlaceholder")}
                className="placeholder:text-footer-text/40 w-full flex-1 bg-transparent px-2 py-4 text-white focus:outline-none"
              />
              <button
                type="button"
                className="pe-2 duration-200 bg-primary font-medium text-footer-text cursor-pointer"
                aria-label="Send Email"
              >
                <Send
                  className={cn(
                    "size-6",
                    locale === "ar" ? "-rotate-135" : "rotate-45",
                  )}
                />
              </button>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="min-w-37.5">
              <h3 className="mb-6 text-lg font-medium leading-7 text-white">
                {column.title}
              </h3>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link} className="leading-6 text-[#fafafa]">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="min-w-37.5">
            <h3 className="mb-6 text-lg font-medium leading-7 text-footer-text">
              {t("downloadApp")}
            </h3>
            <p className="mb-4 text-xs leading-4.5 text-footer-text opacity-70">
              {t("appOffer")}
            </p>

            <div className="flex items-center gap-3">
              <Image
                src="/images/footer/qrcode.png"
                alt="QR Code"
                width={80}
                height={80}
                className="w-20 h-auto"
              />
              <div className="space-y-2">
                <Image
                  src="/images/footer/google-play.png"
                  alt="Google Play"
                  width={110}
                  height={40}
                  className="w-27.5 h-10"
                />
                <Image
                  src="/images/footer/app-store.png"
                  alt="App Store"
                  width={110}
                  height={40}
                  className="w-27.5 h-10"
                />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map(({ label, Value }) => (
                <Link
                  key={label}
                  href="/"
                  aria-label={label}
                  className="flex size-6 items-center justify-center rounded-full font-bold text-white transition-opacity hover:opacity-80"
                >
                  <Value />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="container flex items-center justify-center gap-2 text-center text-[16px] text-white/30">
            <span aria-hidden="true">&copy;</span>
            <span>{t("copyright")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
