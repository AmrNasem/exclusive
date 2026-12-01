"use client";

import Image from "next/image";
import { useCallback, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/use-auth";
import { cn, getImageSource } from "@/lib/utils";
import { useDismiss } from "@/hooks/use-dismiss";
import LogoutButton from "./logout-button";

function getInitials(firstName: string, lastName: string, username: string) {
  const fromName = `${firstName.charAt(0)}${lastName.charAt(0)}`.trim();
  return (fromName || username.slice(0, 2)).toUpperCase();
}

function UserAvatar() {
  const { user } = useAuth();
  const t = useTranslations("Auth");
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleCloseMenu = useCallback(() => setIsOpen(false), []);
  const handleToggleMenu = useCallback(() => setIsOpen(prev => !prev), []);

  useDismiss({
    isOpen,
    onDismiss: handleCloseMenu,
    containerRef,
  });

  if (!user) return null;

  const displayName =
    `${user.firstName} ${user.lastName}`.trim() || user.username;
  const imageSrc = getImageSource(user.image);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={t("userMenu.open")}
        onClick={handleToggleMenu}
        className={cn(
          "relative flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full text-primary transition-colors hover:bg-[#f5f5f5]",
          isOpen && "ring-2 ring-secondary ring-offset-2",
        )}
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="32px"
            className="object-cover"
          />
        ) : (
          <span className="text-xs font-semibold" aria-hidden="true">
            {getInitials(user.firstName, user.lastName, user.username)}
          </span>
        )}
      </button>

      {isOpen ? (
        <div
          id={menuId}
          role="menu"
          aria-label={t("userMenu.open")}
          className="absolute inset-e-0 top-full z-50 mt-3 w-56 rounded-sm bg-black/40 p-4 text-white backdrop-blur-[75px]"
        >
          <p className="truncate text-sm font-medium">{displayName}</p>
          <p className="mt-0.5 truncate text-xs text-white/70">{user.email}</p>

          <LogoutButton setIsOpen={setIsOpen} />
        </div>
      ) : null}
    </div>
  );
}

export default UserAvatar;
