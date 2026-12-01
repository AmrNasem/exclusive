import { logoutAction } from "@/actions/auth";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";

function LogoutButton({
  setIsOpen,
}: {
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const { success, error } = useToast();
  const router = useRouter();
  const t = useTranslations("Auth");
  const { clearSession } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logoutAction();
      clearSession();
      setIsOpen(false);
      success(t("logoutSuccess"));
      router.push("/");
      router.refresh();
    } catch {
      error(t("unexpectedError"));
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <button
      type="button"
      role="menuitem"
      disabled={isLoggingOut}
      onClick={handleLogout}
      className="mt-4 flex w-full cursor-pointer items-center gap-2 rounded-sm py-1 text-start text-sm transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      <LogOut className="size-5 shrink-0" aria-hidden="true" />
      {t("userMenu.logout")}
    </button>
  );
}

export default LogoutButton;
