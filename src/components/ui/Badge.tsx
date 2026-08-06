import type { ReactNode } from "react";
import clsx from "clsx";

interface BadgeProps {
  children: ReactNode;
  color?: string;
  variant?: "solid" | "outline" | "dot";
  className?: string;
}

export function Badge({ children, color, variant = "outline", className }: BadgeProps) {
  if (variant === "dot") {
    return (
      <span className={clsx("inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)]", className)}>
        <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: color ?? "#8b96ac" }} />
        {children}
      </span>
    );
  }
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        variant === "outline" && "border border-[var(--color-border)] text-[var(--color-ink-muted)]",
        variant === "solid" && "text-slate-950",
        className,
      )}
      style={variant === "solid" ? { background: color ?? "#2dd4bf" } : undefined}
    >
      {children}
    </span>
  );
}
