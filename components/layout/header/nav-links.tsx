"use client";

import { usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import Link from "next/link";

function NavLinks() {
  const pathname = usePathname();
  const t = useTranslations("nav");

  const navItems = [
    {
      title: t("home"),
      href: "/",
    },
    {
      title: t("contact"),
      href: "/contact",
    },
    {
      title: t("about"),
      href: "/about",
    },
    {
      title: t("signUp"),
      href: "/sign-up",
    },
  ];

  return (
    <nav
      className="hidden items-center gap-8 lg:flex"
      aria-label="Primary navigation"
    >
      {navItems.map((item) => (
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
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

export default NavLinks;
