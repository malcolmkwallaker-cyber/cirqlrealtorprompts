import { MousePointerClick, ListTodo, FileCheck } from "lucide-react";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Choose a Task",
    desc: "Browse the skills library or open a playbook, and pick the exact task you need done.",
    example: "\"Listing Description Builder\" selected from the library",
  },
  {
    icon: ListTodo,
    title: "Answer Guided Questions",
    desc: "Cirql asks one clear question at a time — no prompt writing, just the facts you already know.",
    example: "Address, best features, tone — 3 quick steps",
  },
  {
    icon: FileCheck,
    title: "Get Finished Work",
    desc: "Review polished, ready-to-use drafts across every format you need, in your brand voice.",
    example: "MLS copy, social posts, email, and video script — done",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">How it works</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--color-ink-muted)]">From blank page to finished work in three steps.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex rounded-xl bg-teal-400/10 p-2.5 text-teal-300">
                <step.icon size={20} />
              </div>
              <span className="text-2xl font-extrabold text-white/10">{i + 1}</span>
            </div>
            <h3 className="text-[15px] font-bold text-[var(--color-ink)]">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">{step.desc}</p>
            <div className="mt-4 rounded-lg border border-dashed border-[var(--color-border)] px-3 py-2 text-xs text-[var(--color-ink-faint)]">
              {step.example}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
