"use client";

import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

const variantMap: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_16px_32px_rgba(217,119,6,0.28)] hover:bg-brand-strong",
  secondary:
    "bg-accent text-white shadow-[0_16px_32px_rgba(15,118,110,0.22)] hover:opacity-90",
  ghost: "bg-white text-foreground hover:bg-surface-strong",
  danger: "bg-danger text-white hover:opacity-90",
};

export function Button({
  children,
  className,
  variant = "primary",
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variantMap[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
