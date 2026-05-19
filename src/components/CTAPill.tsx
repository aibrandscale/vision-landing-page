"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "ghost";

type Props = {
  children: ReactNode;
  variant?: Variant;
  pulse?: boolean;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold tracking-[0.04em] uppercase transition-transform duration-200 will-change-transform select-none active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)] min-h-[52px]";

const variants: Record<Variant, string> = {
  primary:
    "bg-white text-black hover:bg-[#f1f1f5] shadow-[0_10px_40px_-10px_rgba(255,255,255,0.35),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(0,0,0,0.06)]",
  ghost:
    "bg-white/5 text-white border border-[var(--color-border-strong)] hover:bg-white/10 backdrop-blur-sm",
};

export function CTAPill({
  children,
  variant = "primary",
  pulse = false,
  className = "",
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={`${base} ${variants[variant]} ${pulse && variant === "primary" ? "vs-pulse" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
