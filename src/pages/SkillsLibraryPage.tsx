import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { SKILLS, getFeaturedSkills, matchesQuery } from "../data/skills";
import { CATEGORIES } from "../data/categories";
import { SkillCard } from "../components/skills/SkillCard";
import { SkillDetailPanel } from "../components/skills/SkillDetailPanel";
import { CategoryNav } from "../components/skills/CategoryNav";
import { PlaybooksSection } from "../components/marketing/PlaybooksSection";
import { useLibraryStore } from "../store/libraryStore";
import { computeRecentSkillSlugs } from "../lib/library";
import type { Skill, SkillCategoryKey } from "../types";

type ViewMode = "featured" | "recommended" | "recent" | "favorites" | "playbooks" | "all";

const VIEW_TABS: { id: ViewMode; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "recommended", label: "Recommended for You" },
  { id: "recent", label: "Recently Used" },
  { id: "favorites", label: "Favorites" },
  { id: "playbooks", label: "Playbooks" },
  { id: "all", label: "All Skills" },
];

const SUGGESTED_SEARCHES = ["listing description", "follow up", "CMA", "social post", "open house"];

const VALID_VIEW_MODES = VIEW_TABS.map((t) => t.id);

export default function SkillsLibraryPage() {
  const [searchParams] = useSearchParams();
  const requestedView = searchParams.get("view");
  const initialView = VALID_VIEW_MODES.includes(requestedView as ViewMode) ? (requestedView as ViewMode) : "all";

  const [viewMode, setViewMode] = useState<ViewMode>(initialView);
  const [categoryKey, setCategoryKey] = useState<SkillCategoryKey | "all">("all");
  const [query, setQuery] = useState("");
  const [previewSkill, setPreviewSkill] = useState<Skill | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const favoriteSlugs = useLibraryStore((s) => s.favoriteSlugs);
  const generations = useLibraryStore((s) => s.generations);
  const recentSlugs = useMemo(() => computeRecentSkillSlugs(generations, 8), [generations]);

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: SKILLS.length };
    CATEGORIES.forEach((cat) => {
      base[cat.key] = SKILLS.filter((s) => s.category === cat.key).length;
    });
    return base;
  }, []);

  const baseList: Skill[] = useMemo(() => {
    switch (viewMode) {
      case "featured":
        return getFeaturedSkills();
      case "recommended": {
        const recentSet = new Set(recentSlugs);
        return [...SKILLS].sort((a, b) => b.popularity - a.popularity).filter((s) => !recentSet.has(s.slug)).slice(0, 8);
      }
      case "recent":
        return recentSlugs.map((slug) => SKILLS.find((s) => s.slug === slug)).filter(Boolean) as Skill[];
      case "favorites":
        return favoriteSlugs.map((slug) => SKILLS.find((s) => s.slug === slug)).filter(Boolean) as Skill[];
      default:
        return SKILLS;
    }
  }, [viewMode, favoriteSlugs, recentSlugs]);

  const filtered = useMemo(() => {
    return baseList.filter((skill) => {
      const matchesCategory = categoryKey === "all" || skill.category === categoryKey;
      return matchesCategory && matchesQuery(skill, query);
    });
  }, [baseList, categoryKey, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight">Skills Library</h1>
        <p className="mt-2 text-[var(--color-ink-muted)]">
          Ready-to-use AI skills for real estate agents — listings, follow-up, CMAs, recruiting, and social content.
        </p>
      </div>

      <div className="relative mb-5 max-w-xl">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills, deliverables, or use cases..."
          aria-label="Search skills"
          className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] py-3 pl-11 pr-4 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none focus:border-teal-400"
        />
      </div>

      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" role="tablist" aria-label="Library view">
        {VIEW_TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={viewMode === tab.id}
            onClick={() => setViewMode(tab.id)}
            className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              viewMode === tab.id ? "bg-white text-slate-950" : "bg-white/[0.04] text-[var(--color-ink-muted)] hover:bg-white/[0.08] hover:text-[var(--color-ink)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {viewMode === "playbooks" ? (
        <div className="-mx-4 sm:-mx-6 lg:-mx-8">
          <PlaybooksSection />
        </div>
      ) : (
        <div className="flex flex-col gap-8 lg:flex-row">
          <CategoryNav activeKey={categoryKey} onChange={setCategoryKey} counts={counts} variant="sidebar" />

          <div className="min-w-0 flex-1">
            <div className="mb-5 flex items-center justify-between gap-3">
              <CategoryNav activeKey={categoryKey} onChange={setCategoryKey} counts={counts} variant="scroller" />
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-border)] px-3.5 py-2 text-sm font-medium text-[var(--color-ink-muted)] lg:hidden"
              >
                <SlidersHorizontal size={14} /> Filter
              </button>
            </div>

            <p className="mb-5 text-sm text-[var(--color-ink-faint)]">
              <strong className="text-[var(--color-ink-muted)]">{filtered.length}</strong> skill{filtered.length === 1 ? "" : "s"}
            </p>

            {filtered.length === 0 ? (
              <EmptyState viewMode={viewMode} onSuggestion={setQuery} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} onPreview={setPreviewSkill} emphasized={skill.featured} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <SkillDetailPanel skill={previewSkill} onClose={() => setPreviewSkill(null)} />
      <MobileFilterSheet
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        activeKey={categoryKey}
        onChange={(key) => {
          setCategoryKey(key);
          setMobileFiltersOpen(false);
        }}
        counts={counts}
      />
    </div>
  );
}

function EmptyState({ viewMode, onSuggestion }: { viewMode: ViewMode; onSuggestion: (q: string) => void }) {
  const messages: Record<ViewMode, string> = {
    featured: "No featured skills match right now.",
    recommended: "We don't have a recommendation yet — try browsing All Skills.",
    recent: "You haven't run a skill yet. Once you do, it'll show up here for quick access.",
    favorites: "Nothing saved yet. Tap the heart on any skill to favorite it.",
    playbooks: "No playbooks match.",
    all: "No skills match that search.",
  };
  return (
    <div className="rounded-2xl border border-dashed border-[var(--color-border)] px-6 py-16 text-center">
      <p className="text-[var(--color-ink-muted)]">{messages[viewMode]}</p>
      {viewMode === "all" && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-[var(--color-ink-faint)]">Try:</span>
          {SUGGESTED_SEARCHES.map((s) => (
            <button
              key={s}
              onClick={() => onSuggestion(s)}
              className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileFilterSheet({
  open,
  onClose,
  activeKey,
  onChange,
  counts,
}: {
  open: boolean;
  onClose: () => void;
  activeKey: SkillCategoryKey | "all";
  onChange: (key: SkillCategoryKey | "all") => void;
  counts: Record<string, number>;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[105] flex items-end lg:hidden" role="dialog" aria-modal="true" aria-label="Filter by category">
      <div className="absolute inset-0 bg-slate-950/70" onClick={onClose} />
      <div className="relative w-full max-h-[75vh] overflow-y-auto rounded-t-2xl border-t border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--color-ink)]">Filter by category</h2>
          <button onClick={onClose} className="text-sm font-medium text-teal-300">
            Done
          </button>
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onChange("all")}
            className={`rounded-lg px-3 py-3 text-left text-sm font-medium ${activeKey === "all" ? "bg-teal-400/10 text-teal-300" : "text-[var(--color-ink-muted)]"}`}
          >
            All Skills <span className="ml-1 text-xs opacity-70">{counts.all}</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onChange(cat.key)}
              className={`rounded-lg px-3 py-3 text-left text-sm font-medium ${activeKey === cat.key ? "bg-teal-400/10 text-teal-300" : "text-[var(--color-ink-muted)]"}`}
            >
              {cat.label} <span className="ml-1 text-xs opacity-70">{counts[cat.key]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
