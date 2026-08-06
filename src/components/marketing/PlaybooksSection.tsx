import { useState } from "react";
import { Home, UserPlus, CalendarDays, ArrowRight, Sparkles } from "lucide-react";
import { PLAYBOOKS } from "../../data/playbooks";
import { getSkillBySlug } from "../../data/skills";
import { formatMinutes } from "../../lib/format";
import { Button, LinkButton } from "../ui/Button";
import { Modal } from "../ui/Modal";
import type { Playbook } from "../../types";

const ICONS = { Home, UserPlus, CalendarDays };

export function PlaybooksSection() {
  const [activePlaybook, setActivePlaybook] = useState<Playbook | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Playbooks: complete workflows, not isolated prompts</h2>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Chain several skills together to finish an entire real estate workflow in one sitting.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PLAYBOOKS.map((playbook) => {
          const Icon = ICONS[playbook.icon as keyof typeof ICONS] ?? Sparkles;
          return (
            <div key={playbook.id} className="flex flex-col gap-4 rounded-2xl border border-indigo-400/25 bg-gradient-to-b from-indigo-400/[0.07] to-transparent p-6">
              <div className="inline-flex w-fit rounded-xl bg-indigo-400/15 p-2.5 text-indigo-300">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[var(--color-ink)]">{playbook.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">{playbook.description}</p>
              </div>
              <div className="text-xs text-[var(--color-ink-faint)]">
                {playbook.includedSkillSlugs.length} skills · {formatMinutes(playbook.estimatedTimeSavedMinutes)}
              </div>
              <Button variant="outline" size="sm" onClick={() => setActivePlaybook(playbook)} className="mt-auto">
                View playbook <ArrowRight size={14} />
              </Button>
            </div>
          );
        })}
      </div>

      <PlaybookModal playbook={activePlaybook} onClose={() => setActivePlaybook(null)} />
    </section>
  );
}

function PlaybookModal({ playbook, onClose }: { playbook: Playbook | null; onClose: () => void }) {
  if (!playbook) return null;
  const skills = playbook.includedSkillSlugs.map((slug) => getSkillBySlug(slug)).filter(Boolean);
  const firstSkill = skills[0];

  return (
    <Modal
      open={Boolean(playbook)}
      onClose={onClose}
      title={playbook.name}
      maxWidthClass="max-w-xl"
      footer={
        firstSkill && (
          <LinkButton to={`/skills/${firstSkill.slug}/run`}>
            Start Playbook <ArrowRight size={15} />
          </LinkButton>
        )
      }
    >
      <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">{playbook.description}</p>
      <div className="mt-5">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">Included skills, in order</div>
        <ol className="space-y-2">
          {skills.map((skill, i) => (
            <li key={skill!.id} className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-raised)] px-3.5 py-2.5">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-semibold text-[var(--color-ink-muted)]">
                {i + 1}
              </span>
              <span className="text-sm text-[var(--color-ink)]">{skill!.name}</span>
            </li>
          ))}
        </ol>
      </div>
    </Modal>
  );
}
