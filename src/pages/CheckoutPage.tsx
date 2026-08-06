import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Check, CreditCard, Mail } from "lucide-react";
import { PRICING_PLANS } from "../data/pricing";
import { Button, LinkButton } from "../components/ui/Button";
import { useAuthStore } from "../store/authStore";
import { startCheckout } from "../services/paymentService";
import type { PricingPlan } from "../types";

export default function CheckoutPage() {
  const { planId } = useParams<{ planId: string }>();
  const plan = PRICING_PLANS.find((p) => p.id === planId);

  if (!plan) return <Navigate to="/#pricing" replace />;

  return <CheckoutScreen plan={plan} />;
}

function CheckoutScreen({ plan }: { plan: PricingPlan }) {
  const user = useAuthStore((s) => s.user);
  const [notConfigured, setNotConfigured] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    try {
      await startCheckout(plan);
    } catch {
      setNotConfigured(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <Link to="/#pricing" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]">
        <ArrowLeft size={15} /> Back to pricing
      </Link>

      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h1 className="text-xl font-bold text-[var(--color-ink)]">{plan.name}</h1>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-[var(--color-ink)]">{plan.price}</span>
            <span className="ml-1 text-xs text-[var(--color-ink-faint)]">{plan.billingNote}</span>
          </div>
        </div>
        <ul className="mb-6 space-y-2">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-muted)]">
              <Check size={15} className="mt-0.5 flex-shrink-0 text-teal-400" /> {f}
            </li>
          ))}
        </ul>

        {plan.id === "team" ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-teal-400/25 bg-teal-400/[0.06] px-4 py-3 text-sm text-teal-200">
            <Mail size={18} className="mt-0.5 flex-shrink-0" />
            Team plans are set up with our team rather than self-serve checkout. Reach out and we'll put together a quote for your brokerage.
          </div>
        ) : !user ? (
          <div>
            <p className="mb-3 text-sm text-[var(--color-ink-muted)]">Sign in or create an account to continue to checkout.</p>
            <div className="flex gap-2.5">
              <LinkButton to="/login" variant="outline" fullWidth>
                Sign In
              </LinkButton>
              <LinkButton to="/signup" fullWidth>
                Create Account
              </LinkButton>
            </div>
          </div>
        ) : notConfigured ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-sm text-amber-200/90">
            <AlertTriangle size={18} className="mt-0.5 flex-shrink-0" />
            <span>
              Checkout isn't connected to a payment processor in this demo. See{" "}
              <code className="rounded bg-white/5 px-1 py-0.5 text-xs">src/services/paymentService.ts</code> for the exact Stripe integration
              point.
            </span>
          </div>
        ) : (
          <Button onClick={handleCheckout} disabled={loading} fullWidth size="lg">
            <CreditCard size={16} /> {loading ? "Connecting..." : `Continue to Payment`}
          </Button>
        )}
      </div>
    </div>
  );
}
