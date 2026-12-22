"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { useAuth } from "@/hooks/use-auth";

const navItems = [
  {
    title: "home",
    href: "/",
  },
  {
    title: "contact",
    href: "/contact",
  },
  {
    title: "about",
    href: "/about",
  },
  {
    title: "login",
    href: "/login",
  },
];

function NavLinks() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { user } = useAuth();

  return (
    <nav
      className="hidden items-center gap-8 lg:flex"
      aria-label="Primary navigation"
    >
      {(user ? navItems.slice(0, -1) : navItems).map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "font-medium border-b leading-6 text-primary transition-opacity hover:opacity-70",
            pathname === item.href
              ? " border-b-[#D9D9D9]"
              : "border-b-transparent",
          )}
        >
          {t(item.title)}
        </Link>
      ))}
    </nav>
  );
}

export default NavLinks;
