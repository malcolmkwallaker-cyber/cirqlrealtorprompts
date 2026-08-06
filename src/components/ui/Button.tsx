import { forwardRef } from "react";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-950 font-semibold hover:brightness-105 active:brightness-95 shadow-[var(--shadow-card)]",
  secondary: "bg-ink text-slate-950 font-semibold hover:opacity-90 bg-[var(--color-ink)]",
  outline: "border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-teal-400/60 hover:bg-white/[0.03]",
  ghost: "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-white/[0.04]",
  danger: "bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "text-sm px-3.5 py-2 gap-1.5",
  md: "text-sm px-5 py-2.5 gap-2",
  lg: "text-base px-6 py-3.5 gap-2.5",
};

const BASE =
  "inline-flex items-center justify-center rounded-full font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap select-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", icon, iconRight, fullWidth, className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={clsx(BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full", className)}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
});

type LinkButtonProps = CommonProps & Omit<LinkProps, "className">;

export function LinkButton({ variant = "primary", size = "md", icon, iconRight, fullWidth, className, children, ...rest }: LinkButtonProps) {
  return (
    <Link className={clsx(BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full", className)} {...rest}>
      {icon}
      {children}
      {iconRight}
    </Link>
  );
}

type AnchorButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function AnchorButton({ variant = "primary", size = "md", icon, iconRight, fullWidth, className, children, ...rest }: AnchorButtonProps) {
  return (
    <a className={clsx(BASE, VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full", className)} {...rest}>
      {icon}
      {children}
      {iconRight}
    </a>
  );
}
