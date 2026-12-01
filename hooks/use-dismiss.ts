"use client";

import { useEffect, type RefObject } from "react";

type UseDismissOptions = {
  isOpen: boolean;
  onDismiss: () => void;
  containerRef: RefObject<HTMLElement | null>;
};

export function useDismiss({
  isOpen,
  onDismiss,
  containerRef,
}: UseDismissOptions) {
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onDismiss();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onDismiss();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onDismiss, containerRef]);
}
