import { Check } from "lucide-react";
import { PRICING_PLANS } from "../../data/pricing";
import { LinkButton } from "../ui/Button";
import clsx from "clsx";

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Simple pricing for every stage</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--color-ink-muted)]">
          Placeholder plans — editable configuration in <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs">src/data/pricing.ts</code>. No payment
          processor is connected yet.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={clsx(
              "flex flex-col rounded-2xl border p-7",
              plan.highlighted
                ? "border-teal-400/50 bg-gradient-to-b from-teal-400/[0.08] to-transparent shadow-[var(--shadow-card)] lg:-translate-y-2"
                : "border-[var(--color-border)] bg-[var(--color-surface)]",
            )}
          >
            {plan.highlighted && (
              <span className="mb-3 w-fit rounded-full bg-teal-400/15 px-2.5 py-1 text-xs font-semibold text-teal-300">Most popular</span>
            )}
            <h3 className="text-lg font-bold text-[var(--color-ink)]">{plan.name}</h3>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-[var(--color-ink)]">{plan.price}</span>
              <span className="text-sm text-[var(--color-ink-faint)]">{plan.billingNote}</span>
            </div>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{plan.description}</p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-muted)]">
                  <Check size={16} className="mt-0.5 flex-shrink-0 text-teal-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <LinkButton to={`/checkout/${plan.id}`} variant={plan.highlighted ? "primary" : "outline"} className="mt-7" fullWidth>
              {plan.cta}
            </LinkButton>
          </div>
        ))}
      </div>
    </section>
  );
}
