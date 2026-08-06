import { Heart } from "lucide-react";
import { Drawer } from "../ui/Drawer";
import { Button, LinkButton } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { CategoryIcon } from "../../lib/categoryIcons";
import { getCategory } from "../../data/categories";
import { useLibraryStore } from "../../store/libraryStore";
import { useUiStore } from "../../store/uiStore";
import { SkillDetailContent } from "./SkillDetailContent";
import type { Skill } from "../../types";

interface SkillDetailPanelProps {
  skill: Skill | null;
  onClose: () => void;
}

export function SkillDetailPanel({ skill, onClose }: SkillDetailPanelProps) {
  const isFavorite = useLibraryStore((s) => (skill ? s.isFavorite(skill.slug) : false));
  const toggleFavorite = useLibraryStore((s) => s.toggleFavorite);
  const pushToast = useUiStore((s) => s.pushToast);

  if (!skill) return null;
  const category = getCategory(skill.category)!;

  return (
    <Drawer
      open={Boolean(skill)}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5" style={{ color: category.color }}>
            <CategoryIcon category={skill.category} size={20} />
          </div>
          <div>
            <div>{skill.name}</div>
            <Badge variant="dot" color={category.color}>{category.label}</Badge>
          </div>
        </div>
      }
      footer={
        <>
          <Button
            variant="outline"
            onClick={() => {
              toggleFavorite(skill.slug);
              pushToast(isFavorite ? "Removed from favorites" : "Saved to favorites");
            }}
          >
            <Heart size={16} className={isFavorite ? "fill-rose-400 text-rose-400" : ""} />
            {isFavorite ? "Saved" : "Save to Favorites"}
          </Button>
          <LinkButton to={`/skills/${skill.slug}/run`}>Run Skill</LinkButton>
        </>
      }
    >
      <SkillDetailContent skill={skill} />
    </Drawer>
  );
}
