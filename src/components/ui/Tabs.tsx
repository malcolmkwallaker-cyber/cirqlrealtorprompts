import { useRef } from "react";
import clsx from "clsx";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeId, onChange, className }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  function handleKeyDown(e: React.KeyboardEvent) {
    const idx = tabs.findIndex((t) => t.id === activeId);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onChange(tabs[(idx + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onChange(tabs[(idx - 1 + tabs.length) % tabs.length].id);
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Output formats"
      onKeyDown={handleKeyDown}
      className={clsx("flex gap-1.5 overflow-x-auto scrollbar-none", className)}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={clsx(
              "flex-shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-teal-400/15 text-teal-300 ring-1 ring-teal-400/40"
                : "text-[var(--color-ink-muted)] hover:bg-white/5 hover:text-[var(--color-ink)]",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
