import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Clock, UserCircle2, Star, Compass } from "lucide-react";
import { SKILLS, getSkillBySlug } from "../data/skills";
import { PLAYBOOKS } from "../data/playbooks";
import { SkillCard } from "../components/skills/SkillCard";
import { SkillDetailPanel } from "../components/skills/SkillDetailPanel";
import { LinkButton } from "../components/ui/Button";
import { ProgressBar } from "../components/ui/ProgressBar";
import { formatMinutes, timeAgo } from "../lib/format";
import { useAuthStore } from "../store/authStore";
import { useBrandStore } from "../store/brandStore";
import { useLibraryStore } from "../store/libraryStore";
import { computeRecentSkillSlugs } from "../lib/library";
import type { Skill } from "../types";

const NEW_SKILL_SLUGS = SKILLS.slice(-4).map((s) => s.slug);

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const brandProfile = useBrandStore((s) => s.profile);
  const generations = useLibraryStore((s) => s.generations);
  const favoriteSlugs = useLibraryStore((s) => s.favoriteSlugs);
  const [previewSkill, setPreviewSkill] = useState<Skill | null>(null);

  const recentSkillSlugs = useMemo(() => computeRecentSkillSlugs(generations, 4), [generations]);
  const lastGeneration = generations[0];

  const recommended = useMemo(() => {
    const recentSet = new Set(recentSkillSlugs);
    return [...SKILLS].sort((a, b) => b.popularity - a.popularity).filter((s) => !recentSet.has(s.slug)).slice(0, 4);
  }, [recentSkillSlugs]);

  const favoriteSkills = favoriteSlugs.map((slug) => getSkillBySlug(slug)).filter(Boolean) as Skill[];
  const newSkills = NEW_SKILL_SLUGS.map((slug) => getSkillBySlug(slug)).filter(Boolean) as Skill[];

  const timeSavedMinutes = generations.reduce((sum, g) => sum + (getSkillBySlug(g.skillId)?.estimatedTimeSavedMinutes ?? 20), 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}</h1>
          <p className="mt-1.5 text-[var(--color-ink-muted)]">Here's where things stand.</p>
        </div>
        <LinkButton to="/skills">
          <Sparkles size={16} /> Run a Skill
        </LinkButton>
      </div>

      <div className="mb-8 grid gap-5 sm:grid-cols-3">
        <StatCard icon={Clock} label="Time saved so far" value={generations.length ? formatMinutes(timeSavedMinutes).replace("~", "") : "—"} sub="Based on skills you've run" />
        <StatCard icon={Star} label="Favorite skills" value={String(favoriteSkills.length)} sub="Saved for quick access" />
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">
            <UserCircle2 size={14} className="text-teal-400" /> Profile completion
          </div>
          <ProgressBar value={brandProfile.completion} max={100} />
          <Link to="/brand-setup" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-300 hover:text-teal-200">
            {brandProfile.completion < 100 ? "Finish your brand profile" : "Edit your brand profile"} <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {lastGeneration && (
        <section className="mb-10 rounded-2xl border border-teal-400/30 bg-gradient-to-r from-teal-400/[0.07] to-transparent p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-teal-300">Continue where you left off</div>
              <div className="text-[15px] font-semibold text-[var(--color-ink)]">{lastGeneration.title}</div>
              <div className="text-xs text-[var(--color-ink-faint)]">{timeAgo(lastGeneration.updatedAt)}</div>
            </div>
            <LinkButton to={`/skills/${lastGeneration.skillId}/run`} variant="outline" size="sm">
              Resume <ArrowRight size={14} />
            </LinkButton>
          </div>
        </section>
      )}

      <DashboardSection title="Recommended for you" viewAllHref="/skills">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recommended.map((skill) => (
            <SkillCard key={skill.id} skill={skill} onPreview={setPreviewSkill} />
          ))}
        </div>
      </DashboardSection>

      <DashboardSection title="Recent generations" viewAllHref="/skills?view=recent">
        {generations.length === 0 ? (
          <EmptyRow message="You haven't run a skill yet. Try one from the library to see it here." />
        ) : (
          <div className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
            {generations.slice(0, 5).map((g) => {
              const skill = getSkillBySlug(g.skillId);
              return (
                <div key={g.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <div className="text-sm font-semibold text-[var(--color-ink)]">{g.title}</div>
                    <div className="text-xs text-[var(--color-ink-faint)]">{timeAgo(g.updatedAt)}{g.favorite ? " · Saved" : ""}</div>
                  </div>
                  {skill && (
                    <LinkButton to={`/skills/${skill.slug}/run`} variant="ghost" size="sm">
                      Run again <ArrowRight size={13} />
                    </LinkButton>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </DashboardSection>

      <DashboardSection title="Favorite skills" viewAllHref="/skills?view=favorites">
        {favoriteSkills.length === 0 ? (
          <EmptyRow message="Tap the heart on any skill to save it here for quick access." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {favoriteSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} onPreview={setPreviewSkill} />
            ))}
          </div>
        )}
      </DashboardSection>

      <DashboardSection title="Featured playbooks" viewAllHref="/skills?view=playbooks">
        <div className="grid gap-5 sm:grid-cols-3">
          {PLAYBOOKS.map((playbook) => {
            const firstSkill = getSkillBySlug(playbook.includedSkillSlugs[0]);
            return (
              <div key={playbook.id} className="flex flex-col gap-3 rounded-2xl border border-indigo-400/25 bg-gradient-to-b from-indigo-400/[0.06] to-transparent p-5">
                <div className="inline-flex w-fit rounded-lg bg-indigo-400/15 p-2 text-indigo-300">
                  <Compass size={17} />
                </div>
                <div className="text-sm font-bold text-[var(--color-ink)]">{playbook.name}</div>
                <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">{playbook.description}</p>
                {firstSkill && (
                  <LinkButton to={`/skills/${firstSkill.slug}/run`} variant="outline" size="sm" className="mt-auto">
                    Start Playbook <ArrowRight size={13} />
                  </LinkButton>
                )}
              </div>
            );
          })}
        </div>
      </DashboardSection>

      <DashboardSection title="New skills" viewAllHref="/skills">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} onPreview={setPreviewSkill} />
          ))}
        </div>
      </DashboardSection>

      <SkillDetailPanel skill={previewSkill} onClose={() => setPreviewSkill(null)} />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub }: { icon: typeof Clock; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">
        <Icon size={14} className="text-teal-400" /> {label}
      </div>
      <div className="text-2xl font-extrabold text-[var(--color-ink)]">{value}</div>
      <div className="mt-1 text-xs text-[var(--color-ink-faint)]">{sub}</div>
    </div>
  );
}

function DashboardSection({ title, viewAllHref, children }: { title: string; viewAllHref: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[var(--color-ink)]">{title}</h2>
        <Link to={viewAllHref} className="text-sm font-medium text-teal-300 hover:text-teal-200">
          View all
        </Link>
      </div>
      {children}
    </section>
  );
}

function EmptyRow({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--color-border)] px-6 py-10 text-center text-sm text-[var(--color-ink-muted)]">
      {message}
    </div>
  );
}
