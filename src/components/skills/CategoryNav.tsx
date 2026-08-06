import clsx from "clsx";
import { LayoutGrid } from "lucide-react";
import { CATEGORIES } from "../../data/categories";
import { CategoryIcon } from "../../lib/categoryIcons";
import type { SkillCategoryKey } from "../../types";

interface CategoryNavProps {
  activeKey: SkillCategoryKey | "all";
  onChange: (key: SkillCategoryKey | "all") => void;
  counts: Record<string, number>;
  variant?: "sidebar" | "scroller";
}

export function CategoryNav({ activeKey, onChange, counts, variant = "sidebar" }: CategoryNavProps) {
  if (variant === "scroller") {
    return (
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none lg:hidden" role="tablist" aria-label="Filter by category">
        <CategoryPill active={activeKey === "all"} onClick={() => onChange("all")} label="All" count={counts.all} />
        {CATEGORIES.map((cat) => (
          <CategoryPill
            key={cat.key}
            active={activeKey === cat.key}
            onClick={() => onChange(cat.key)}
            label={cat.label}
            color={cat.color}
            count={counts[cat.key]}
          />
        ))}
      </div>
    );
  }

  return (
    <nav aria-label="Filter by category" className="hidden w-60 flex-shrink-0 lg:block">
      <div className="sticky top-24 flex flex-col gap-1">
        <SidebarItem active={activeKey === "all"} onClick={() => onChange("all")} icon={<LayoutGrid size={16} />} label="All Skills" count={counts.all} />
        <div className="my-2 h-px bg-[var(--color-border)]" />
        {CATEGORIES.map((cat) => (
          <SidebarItem
            key={cat.key}
            active={activeKey === cat.key}
            onClick={() => onChange(cat.key)}
            icon={<CategoryIcon category={cat.key} size={16} />}
            iconColor={cat.color}
            label={cat.label}
            count={counts[cat.key]}
          />
        ))}
      </div>
    </nav>
  );
}

function SidebarItem({
  active,
  onClick,
  icon,
  iconColor,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  iconColor?: string;
  label: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={clsx(
        "flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
        active ? "bg-teal-400/10 text-teal-300" : "text-[var(--color-ink-muted)] hover:bg-white/5 hover:text-[var(--color-ink)]",
      )}
    >
      <span className="flex items-center gap-2.5">
        <span style={{ color: active ? undefined : iconColor }}>{icon}</span>
        {label}
      </span>
      {typeof count === "number" && <span className="text-xs text-[var(--color-ink-faint)]">{count}</span>}
    </button>
  );
}

function CategoryPill({
  active,
  onClick,
  label,
  color,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={clsx(
        "flex-shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
        active
          ? "border-teal-400/60 bg-teal-400/15 text-teal-300"
          : "border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]",
      )}
    >
      {color && <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ background: color }} />}
      {label}
      {typeof count === "number" && <span className="ml-1.5 text-xs opacity-70">{count}</span>}
    </button>
  );
}
