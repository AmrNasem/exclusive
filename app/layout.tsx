import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast/toast-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { getMeAction } from "@/actions/auth";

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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await cookies()).get("NEXT_LOCALE")?.value ?? "en";
  const isRTL = locale === "ar";

  const user = await getMeAction();
  console.log("LAYOUT USER: ", user)
  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-primary">
        <AuthProvider initialUser={user.success ? user.data : null}>
          <ToastProvider>
            <div className="flex min-h-screen flex-col">{children}</div>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
