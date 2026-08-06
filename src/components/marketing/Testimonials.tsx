import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials";
import { Card } from "../ui/Card";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Early feedback from agents testing Cirql</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--color-ink-muted)]">
          Placeholder testimonials — swap in real, permissioned quotes in{" "}
          <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs">src/data/testimonials.ts</code> before launch.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Card key={i}>
            <Quote size={20} className="mb-3 text-teal-400" />
            <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">"{t.quote}"</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-xs font-semibold text-[var(--color-ink-muted)]">
                {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--color-ink)]">{t.name}</div>
                <div className="text-xs text-[var(--color-ink-faint)]">{t.role}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
