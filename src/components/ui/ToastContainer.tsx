import { CheckCircle2, Info, AlertCircle } from "lucide-react";
import { useUiStore } from "../../store/uiStore";

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

const COLORS = {
  success: "text-teal-400",
  info: "text-cyan-400",
  error: "text-rose-400",
};

export function ToastContainer() {
  const toasts = useUiStore((s) => s.toasts);

  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed bottom-4 left-1/2 z-[200] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:bottom-6"
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.tone];
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-4 py-3 text-sm font-medium text-[var(--color-ink)] shadow-[var(--shadow-pop)] animate-fade-up"
          >
            <Icon size={18} className={`flex-shrink-0 ${COLORS[toast.tone]}`} />
            {toast.message}
          </div>
        );
      })}
    </div>
  );
}
