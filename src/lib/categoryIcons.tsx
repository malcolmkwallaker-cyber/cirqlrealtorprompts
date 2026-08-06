import {
  Home,
  MessageCircleHeart,
  Calculator,
  Users,
  Share2,
  UserPlus,
  FileCheck2,
  Settings2,
  Waves,
  Compass,
  Star,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategoryKey } from "../types";

export const CATEGORY_ICONS: Record<SkillCategoryKey, LucideIcon> = {
  listings: Home,
  leads: MessageCircleHeart,
  cma: Calculator,
  clients: Users,
  social: Share2,
  recruiting: UserPlus,
  transactions: FileCheck2,
  systems: Settings2,
  lake: Waves,
  buyer: Compass,
  reputation: Star,
  niche: HeartHandshake,
};

export function CategoryIcon({ category, size = 18, className }: { category: SkillCategoryKey; size?: number; className?: string }) {
  const Icon = CATEGORY_ICONS[category] ?? Home;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
