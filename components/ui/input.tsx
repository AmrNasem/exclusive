"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "bg-product-card-bg flex h-11 w-full rounded-sm border border-black/10 px-3 py-2 text-sm outline-none transition-shadow placeholder:text-primary/40 focus-visible:ring focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
