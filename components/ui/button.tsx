import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

type ButtonVariant = "primary" | "secondary" | "green" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary",
  secondary:
    "bg-secondary text-white hover:bg-secondary/90 focus-visible:ring-secondary",
  green:
    "bg-button-green text-white hover:bg-button-green/90 focus-visible:ring-button-green",
  outline:
    "border border-[#E5E5E5] bg-white text-[#202C46] hover:bg-[#F5F5F5] focus-visible:ring-[#202C46]",
  ghost:
    "bg-transparent text-[#202C46] hover:bg-product-card-bg focus-visible:ring-[#202C46]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-5 text-base",
};

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

export function Button(props: ButtonProps | LinkButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    size = "md",
    ...remainingProps
  } = props;

  if ("href" in props && props.href) {
    const { href, target, rel, ...anchorProps } =
      remainingProps as LinkButtonProps;

    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={getButtonClasses(variant, size, className)}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = remainingProps as ButtonProps;

  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
