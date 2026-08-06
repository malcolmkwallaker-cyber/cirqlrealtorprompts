import { Heart, Clock, Eye } from "lucide-react";
import { LinkButton, Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { CategoryIcon } from "../../lib/categoryIcons";
import { getCategory } from "../../data/categories";
import { formatMinutes } from "../../lib/format";
import { useLibraryStore } from "../../store/libraryStore";
import type { Skill } from "../../types";
import clsx from "clsx";

interface SkillCardProps {
  skill: Skill;
  onPreview: (skill: Skill) => void;
  emphasized?: boolean;
}

export function SkillCard({ skill, onPreview, emphasized }: SkillCardProps) {
  const category = getCategory(skill.category)!;
  const isFavorite = useLibraryStore((s) => s.isFavorite(skill.slug));
  const toggleFavorite = useLibraryStore((s) => s.toggleFavorite);

  return (
    <div
      className={clsx(
        "flex flex-col gap-4 rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5",
        emphasized
          ? "border-teal-400/40 bg-gradient-to-b from-teal-400/[0.06] to-transparent shadow-[var(--shadow-card)] hover:border-teal-400/60"
          : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white/5" style={{ color: category.color }}>
            <CategoryIcon category={skill.category} size={18} />
          </div>
          <div>
            <h3 className="text-[15px] font-bold leading-tight text-[var(--color-ink)]">{skill.name}</h3>
            <Badge variant="dot" color={category.color}>{category.label}</Badge>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${skill.name} from favorites` : `Add ${skill.name} to favorites`}
          onClick={() => toggleFavorite(skill.slug)}
          className="flex-shrink-0 rounded-full p-1.5 text-[var(--color-ink-faint)] hover:bg-white/5 hover:text-rose-400"
        >
          <Heart size={17} className={isFavorite ? "fill-rose-400 text-rose-400" : ""} />
        </button>
      </div>

      <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">{skill.shortDescription}</p>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--color-ink-faint)]">
        <span className="inline-flex items-center gap-1">
          <Clock size={13} /> {formatMinutes(skill.estimatedTimeSavedMinutes)}
        </span>
        <span>Includes {skill.deliverables.slice(0, 2).join(" & ").toLowerCase()}{skill.deliverables.length > 2 ? ` +${skill.deliverables.length - 2} more` : ""}</span>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-1">
        <Button variant="outline" size="sm" fullWidth onClick={() => onPreview(skill)}>
          <Eye size={15} /> Preview
        </Button>
        <LinkButton to={`/skills/${skill.slug}/run`} size="sm" fullWidth>
          Run Skill
        </LinkButton>
      </div>
    </div>
  );
}
