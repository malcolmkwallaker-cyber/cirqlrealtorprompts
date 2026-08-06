import type { Playbook } from "../types";

export const PLAYBOOKS: Playbook[] = [
  {
    id: "launch-new-listing",
    slug: "launch-a-new-listing",
    name: "Launch a New Listing",
    description: "Everything you need from intake to price improvement, generated in your brand voice and ready to send.",
    icon: "Home",
    estimatedTimeSavedMinutes: 180,
    includedSkillSlugs: [
      "listing-description-writer",
      "just-listed-post",
      "video-script-market-update",
      "open-house-invite",
      "showing-feedback-followup",
      "price-reduction-post",
    ],
  },
  {
    id: "convert-new-lead",
    slug: "convert-a-new-lead",
    name: "Convert a New Lead",
    description: "The full first-contact sequence — text, email, call script, and a seven-day follow-up plan.",
    icon: "UserPlus",
    estimatedTimeSavedMinutes: 120,
    includedSkillSlugs: [
      "lead-response-sprint",
      "fsbo-follow-up",
      "referral-request-template",
      "past-client-checkin",
    ],
  },
  {
    id: "build-month-of-content",
    slug: "build-a-month-of-content",
    name: "Build a Month of Content",
    description: "Go from a blank calendar to a full month of posts, scripts, and repurposed content in one sitting.",
    icon: "CalendarDays",
    estimatedTimeSavedMinutes: 240,
    includedSkillSlugs: [
      "content-calendar",
      "post-writer",
      "caption-writer",
      "video-script-market-update",
      "content-repurposer",
      "carousel-writer",
    ],
  },
];

export function getPlaybookBySlug(slug: string): Playbook | undefined {
  return PLAYBOOKS.find((p) => p.slug === slug);
}
