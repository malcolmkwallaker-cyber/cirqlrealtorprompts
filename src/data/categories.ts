import type { SkillCategory } from "../types";

export const CATEGORIES: SkillCategory[] = [
  { key: "listings", label: "Listings & Marketing", color: "#22d3ee", description: "Descriptions, campaigns, and promotion for active listings." },
  { key: "leads", label: "Lead Follow-Up", color: "#a78bfa", description: "Turn new leads and your sphere into booked appointments." },
  { key: "cma", label: "CMA & Pricing", color: "#f5a524", description: "Pricing conversations, comps, and valuation support." },
  { key: "clients", label: "Client Communication", color: "#f0abfc", description: "Keep buyers and sellers informed at every step." },
  { key: "social", label: "Social & Content", color: "#2dd4bf", description: "Posts, captions, and video scripts in your voice." },
  { key: "recruiting", label: "Recruiting & Teams", color: "#6366f1", description: "Grow and lead a team or brokerage." },
  { key: "transactions", label: "Transactions", color: "#fb7185", description: "Keep files, deadlines, and compliance on track." },
  { key: "systems", label: "Systems & Automation", color: "#99f6e4", description: "Business infrastructure: brand, content engine, scorecards." },
  { key: "lake", label: "Lake & Relocation", color: "#38bdf8", description: "Lifestyle marketing for lake, cabin, and relocation buyers." },
  { key: "buyer", label: "Buyer Representation", color: "#34d399", description: "Tools for representing and guiding buyers." },
  { key: "reputation", label: "Reputation & Local Authority", color: "#fde047", description: "Reviews, local search, and market credibility." },
  { key: "niche", label: "Niche & Life Events", color: "#c084fc", description: "Sensitive situations and specialized transactions." },
];

export function getCategory(key: string): SkillCategory | undefined {
  return CATEGORIES.find((c) => c.key === key);
}
