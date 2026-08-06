import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useDialog } from "../../lib/useDialog";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  widthClass?: string;
}

export function Drawer({ open, onClose, title, children, footer, widthClass = "sm:max-w-xl" }: DrawerProps) {
  const containerRef = useDialog(open, onClose);
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end" role="presentation">
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm animate-fade-in" onClick={onClose} aria-hidden="true" />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`relative flex h-full w-full ${widthClass} flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-pop)] animate-scale-in`}
        style={{ animationName: "fade-in" }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] p-5 sm:p-6">
          <h2 id="drawer-title" className="text-lg font-bold text-[var(--color-ink)] pr-4">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-full p-1.5 text-[var(--color-ink-faint)] hover:bg-white/5 hover:text-[var(--color-ink)]"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">{children}</div>
        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--color-border)] p-5 sm:p-6">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
