import { Clock, Palette, Zap, Layers, MessageSquareText, Repeat } from "lucide-react";

const BENEFITS = [
  { icon: Clock, title: "Save time on repetitive work", desc: "Skip the blank page for the tasks you do every single week." },
  { icon: Palette, title: "Keep your brand voice consistent", desc: "Every skill draws on your saved tone, phrases, and preferences." },
  { icon: Zap, title: "Follow up faster", desc: "Get the first touch out in minutes instead of at the end of the day." },
  { icon: Layers, title: "Turn one idea into multiple pieces", desc: "One listing becomes MLS copy, social posts, an email, and a script." },
  { icon: MessageSquareText, title: "Create professional client communication", desc: "Handle sensitive updates and hard conversations with confidence." },
  { icon: Repeat, title: "Build repeatable business systems", desc: "Turn one-off wins into playbooks you can run again and again." },
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Why agents use Cirql</h2>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Less time producing content, more time with clients.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((b) => (
          <div key={b.title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <div className="mb-3 inline-flex rounded-xl bg-teal-400/10 p-2.5 text-teal-300">
              <b.icon size={20} />
            </div>
            <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">{b.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
