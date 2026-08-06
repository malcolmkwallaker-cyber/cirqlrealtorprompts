import { Clock, ListChecks, Users, CalendarClock, FileOutput } from "lucide-react";
import { formatMinutes } from "../../lib/format";
import type { Skill } from "../../types";

export function SkillDetailContent({ skill }: { skill: Skill }) {
  const requiredInfo = skill.steps.flatMap((step) => step.questions.filter((q) => q.required).map((q) => q.label));

  return (
    <>
      <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">{skill.fullDescription}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <DetailItem icon={Users} label="Who it's for" value={skill.whoItsFor} />
        <DetailItem icon={CalendarClock} label="When to use it" value={skill.whenToUse} />
        <DetailItem
          icon={Clock}
          label="Estimated completion time"
          value={`${formatMinutes(skill.estimatedTimeSavedMinutes)} · ${skill.steps.length}-step guided workflow`}
        />
        <DetailItem icon={FileOutput} label="What it creates" value={skill.deliverables.join(", ")} />
      </div>

      {requiredInfo.length > 0 && (
        <div className="mt-6">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
            <ListChecks size={16} className="text-teal-400" /> Required information
          </div>
          <ul className="space-y-1.5 text-sm text-[var(--color-ink-muted)]">
            {requiredInfo.map((label) => (
              <li key={label} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--color-ink-faint)]" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-4">
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">Example input</div>
          <p className="text-sm text-[var(--color-ink-muted)]">{skill.exampleInput}</p>
        </div>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-4">
          <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">Example output</div>
          <p className="text-sm text-[var(--color-ink-muted)]">{skill.exampleOutput}</p>
        </div>
      </div>
    </>
  );
}

function DetailItem({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-4">
      <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">
        <Icon size={14} className="text-teal-400" /> {label}
      </div>
      <p className="text-sm text-[var(--color-ink)]">{value}</p>
    </div>
  );
}
