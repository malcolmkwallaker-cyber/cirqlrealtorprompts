import type { PricingPlan } from "../types";

/**
 * PAYMENT INTEGRATION POINT — no payment processor is connected.
 * ------------------------------------------------------------------
 * TO CONNECT STRIPE:
 * 1. Add VITE_STRIPE_PUBLISHABLE_KEY to your environment (see .env.example).
 * 2. Create a server endpoint (e.g. POST /api/checkout-session) that uses
 *    your Stripe secret key to create a Checkout Session or Subscription
 *    for the selected plan. The secret key must never reach this client
 *    bundle.
 * 3. Replace `startCheckout` below with a call to that endpoint, then
 *    redirect to the returned Checkout Session URL
 *    (or use @stripe/stripe-js's redirectToCheckout with the session id).
 *
 * Until that endpoint exists, `startCheckout` intentionally throws so the
 * UI can show a clear "checkout isn't connected yet" state instead of
 * silently pretending payment succeeded.
 */
export class CheckoutNotConfiguredError extends Error {
  constructor(planId: string) {
    super(`Checkout for plan "${planId}" is not connected to a payment processor yet.`);
    this.name = "CheckoutNotConfiguredError";
  }
}

export async function startCheckout(plan: PricingPlan): Promise<never> {
  throw new CheckoutNotConfiguredError(plan.id);
}
