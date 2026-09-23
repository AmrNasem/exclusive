"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Contact",
    href: "/contact",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Sign Up",
    href: "/sign-up",
  },
];

function NavLinks() {
  const pathname = usePathname();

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
