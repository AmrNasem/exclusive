import { Locale } from "@/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import { AuthProvider } from "./auth-provider";
import { ToastProvider } from "@/components/ui/toast/toast-provider";
import { getMessages } from "next-intl/server";
import { getMeAction } from "@/actions/auth";

async function Providers({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const messages = await getMessages();
  const user = await getMeAction();
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <AuthProvider initialUser={user.success ? user.data : null}>
        <ToastProvider>{children}</ToastProvider>
      </AuthProvider>
    </NextIntlClientProvider>
  );
}

export default Providers;
