import { useState } from "react";
import { getFeaturedSkills } from "../../data/skills";
import { SkillCard } from "../skills/SkillCard";
import { SkillDetailPanel } from "../skills/SkillDetailPanel";
import { LinkButton } from "../ui/Button";
import type { Skill } from "../../types";

const featured = getFeaturedSkills();

export function FeaturedSkills() {
  const [previewSkill, setPreviewSkill] = useState<Skill | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Featured skills</h2>
          <p className="mt-2 max-w-lg text-sm text-[var(--color-ink-muted)]">A few of the most-used skills — the full library covers dozens more.</p>
        </div>
        <LinkButton to="/skills" variant="outline" size="sm">
          Browse all skills
        </LinkButton>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((skill) => (
          <SkillCard key={skill.id} skill={skill} onPreview={setPreviewSkill} emphasized />
        ))}
      </div>
      <SkillDetailPanel skill={previewSkill} onClose={() => setPreviewSkill(null)} />
    </section>
  );
}
