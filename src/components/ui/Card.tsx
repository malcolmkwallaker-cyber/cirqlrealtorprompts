import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  interactive?: boolean;
  highlighted?: boolean;
}

export function Card({ children, interactive, highlighted, className, ...rest }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] transition-all duration-200",
        highlighted ? "border-teal-400/50 ring-1 ring-teal-400/20" : "border-[var(--color-border)]",
        interactive && "hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
