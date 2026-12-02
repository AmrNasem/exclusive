import Providers from "@/providers/providers";
import "./globals.css";
import { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Inter, Poppins } from "next/font/google";
import { Locale } from "@/i18n/routing";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Exclusive",
  description: "Multi-language e-commerce storefront shell",
};

async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (await getLocale()) as Locale;
  const isRTL = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-primary">
        <Providers locale={locale}>{children}</Providers>
      </body>
    </html>
  );
}

export default RootLayout;
