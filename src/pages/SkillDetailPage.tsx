import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import { getSkillBySlug } from "../data/skills";
import { getCategory } from "../data/categories";
import { CategoryIcon } from "../lib/categoryIcons";
import { Badge } from "../components/ui/Badge";
import { Button, LinkButton } from "../components/ui/Button";
import { SkillDetailContent } from "../components/skills/SkillDetailContent";
import { useLibraryStore } from "../store/libraryStore";
import { useUiStore } from "../store/uiStore";

export default function SkillDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const skill = slug ? getSkillBySlug(slug) : undefined;
  const isFavorite = useLibraryStore((s) => (skill ? s.isFavorite(skill.slug) : false));
  const toggleFavorite = useLibraryStore((s) => s.toggleFavorite);
  const pushToast = useUiStore((s) => s.pushToast);

  if (!skill) return <Navigate to="/skills" replace />;
  const category = getCategory(skill.category)!;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]">
        <ArrowLeft size={15} /> All skills
      </Link>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5" style={{ color: category.color }}>
            <CategoryIcon category={skill.category} size={22} />
          </div>
          <div>
            <Badge variant="dot" color={category.color}>{category.label}</Badge>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--color-ink)]">{skill.name}</h1>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <SkillDetailContent skill={skill} />
      </div>

      <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-6">
        <LinkButton to={`/skills/${skill.slug}/run`} size="lg">
          Run Skill
        </LinkButton>
        <Button
          variant="outline"
          size="lg"
          onClick={() => {
            toggleFavorite(skill.slug);
            pushToast(isFavorite ? "Removed from favorites" : "Saved to favorites");
          }}
        >
          <Heart size={16} className={isFavorite ? "fill-rose-400 text-rose-400" : ""} />
          {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
        </Button>
      </div>
    </div>
  );
}
