import type { PricingPlan } from "../types";

/**
 * EDITABLE CONFIGURATION — pricing, copy, and feature lists below are
 * placeholder plans meant to be adjusted from one place. No payment
 * processor is connected; see src/services/paymentService.ts for the
 * exact integration point for Stripe (or another provider).
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$25",
    billingNote: "one-time",
    description: "Get full access to the library and start creating right away.",
    features: [
      "Access to the skills library",
      "Core real estate skills",
      "Copy and export results",
      "Basic brand profile",
    ],
    cta: "Get Starter",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    billingNote: "per month",
    description: "For agents who create content and follow up every single week.",
    features: [
      "Full skills library",
      "Saved brand profile",
      "Saved generations",
      "Premium playbooks",
      "New skills added regularly",
      "Priority updates",
    ],
    cta: "Start Pro",
    highlighted: true,
  },
  {
    id: "team",
    name: "Team",
    price: "Custom",
    billingNote: "pricing",
    description: "For teams and brokerages who want shared brand controls.",
    features: [
      "Shared team templates",
      "Brand and compliance controls",
      "Team member access",
      "Admin-approved resources",
      "Team analytics",
    ],
    cta: "Talk to Us",
  },
];
