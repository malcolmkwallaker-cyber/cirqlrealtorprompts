import type { SkillCategoryKey } from "../types";

/**
 * The original Cirql skills catalog. This is the source of truth for which
 * skills exist and which category/legacy "files" weight they carry — skills.ts
 * builds the full customer-facing Skill records on top of this list.
 */
export interface RawCatalogEntry {
  slug: string;
  cat: SkillCategoryKey;
  files: number;
  desc: string;
}

export const RAW_CATALOG: RawCatalogEntry[] = [
  { slug: "listing-description-writer", cat: "listings", files: 1, desc: "Turn property facts into a persuasive, Fair Housing-compliant description that sells the lifestyle, not just the square footage." },
  { slug: "just-listed-post", cat: "listings", files: 2, desc: "Generate a Just Listed announcement for Facebook, Instagram, and email in one pass, tuned to your brand voice." },
  { slug: "open-house-invite", cat: "listings", files: 3, desc: "Build an open-house invite sequence: social post, door-knocking script, and same-day follow-up text." },
  { slug: "neighborhood-guide-writer", cat: "listings", files: 1, desc: "Draft a buyer-facing neighborhood guide covering schools, lake access, commute times, and local flavor." },
  { slug: "listing-presentation-builder", cat: "listings", files: 4, desc: "Assemble a seller listing presentation with your value proposition, comps, and marketing plan." },
  { slug: "drone-shot-caption", cat: "listings", files: 1, desc: "Write captions for aerial and drone listing photos that highlight setting, acreage, and shoreline." },
  { slug: "price-reduction-post", cat: "listings", files: 1, desc: "Reframe a price improvement announcement so it reads as an opportunity, not a red flag." },

  { slug: "sphere-rotation-planner", cat: "leads", files: 2, desc: "Organize your sphere of influence into a 12-group rotation so no contact goes quiet for more than a month." },
  { slug: "expired-listing-outreach", cat: "leads", files: 3, desc: "First-contact script and follow-up sequence for expired listings that leads with value, not pressure." },
  { slug: "fsbo-follow-up", cat: "leads", files: 3, desc: "Respectful, non-pushy FSBO outreach across call, text, and mailer touches." },
  { slug: "past-client-checkin", cat: "leads", files: 1, desc: "A quarterly check-in message for past clients that opens the door for referrals without asking directly." },
  { slug: "lead-response-sprint", cat: "leads", files: 2, desc: "Draft the first five touches for a new online lead across text, call script, and email within the first hour." },
  { slug: "referral-request-template", cat: "leads", files: 1, desc: "Ask a happy client for a referral in a way that feels natural and easy to say yes to." },

  { slug: "cma-assistant", cat: "cma", files: 1, desc: "Pull comps and public records to build a full CMA for any residential property, written or presentation-ready." },
  { slug: "seller-net-sheet-explainer", cat: "cma", files: 1, desc: "Turn a net sheet into a plain-language explanation a seller can actually follow." },
  { slug: "multiple-offer-strategy", cat: "cma", files: 2, desc: "Prepare the buyer conversation for navigating a multiple-offer situation without over-promising." },
  { slug: "price-it-right-conversation", cat: "cma", files: 1, desc: "Talking points for the pricing conversation when a seller wants to list above market." },
  { slug: "lake-property-valuation", cat: "cma", files: 2, desc: "Adjust a standard CMA for lake frontage, elevation, dock rights, and recreational value." },

  { slug: "buyer-consultation-agenda", cat: "clients", files: 1, desc: "Agenda and talking points for a first buyer consultation meeting." },
  { slug: "complicated-issue-explainer", cat: "clients", files: 1, desc: "Translate a complicated real estate issue — title, contingency, inspection — into calm, plain-language messaging." },
  { slug: "showing-feedback-followup", cat: "clients", files: 1, desc: "Turn showing feedback into a message that keeps the seller informed without creating panic." },
  { slug: "closing-day-checklist", cat: "clients", files: 1, desc: "A clear closing-day checklist for clients so nothing catches them by surprise." },
  { slug: "relocation-welcome-packet", cat: "clients", files: 3, desc: "Build a relocation client welcome packet covering the move, the market, and next steps." },
  { slug: "difficult-conversation-script", cat: "clients", files: 1, desc: "A calm, honest script for a hard conversation — a low offer, a failed inspection, a price cut." },

  { slug: "caption-writer", cat: "social", files: 1, desc: "Write a caption for a visual-first post — Instagram, Reels, TikTok, or Facebook." },
  { slug: "post-writer", cat: "social", files: 1, desc: "Draft a standalone text-first post for LinkedIn, Threads, or Facebook in your voice." },
  { slug: "carousel-writer", cat: "social", files: 2, desc: "Write slide-by-slide content for an Instagram or LinkedIn carousel." },
  { slug: "hook-writer", cat: "social", files: 1, desc: "Write opening lines and hooks that stop the scroll before the caption even starts." },
  { slug: "content-calendar", cat: "social", files: 1, desc: "Plan a weekly or monthly posting schedule across your active platforms." },
  { slug: "video-script-market-update", cat: "social", files: 1, desc: "A 60-second market update video script for social, written in your voice." },
  { slug: "testimonial-request", cat: "social", files: 1, desc: "Ask a past client for a video or written testimonial in a way that is easy to say yes to." },
  { slug: "content-repurposer", cat: "social", files: 2, desc: "Turn one piece of content into multiple formats across platforms." },

  { slug: "agent-recruiting-pitch", cat: "recruiting", files: 2, desc: "A recruiting conversation opener built around your culture and growth story, not just splits." },
  { slug: "agent-onboarding-checklist", cat: "recruiting", files: 1, desc: "A 30/60/90-day onboarding checklist for a new agent joining your team." },
  { slug: "team-culture-standards", cat: "recruiting", files: 1, desc: "Draft culture and conduct standards for your office or team, open to any values framework." },
  { slug: "leadership-development-plan", cat: "recruiting", files: 2, desc: "A growth plan for an agent moving from producer to team lead." },
  { slug: "recruiting-follow-up", cat: "recruiting", files: 1, desc: "A follow-up sequence for a recruiting conversation that went well but has not closed." },

  { slug: "transaction-coordinator", cat: "transactions", files: 2, desc: "Track a file end to end — dates, documents, and the people waiting on you." },
  { slug: "contract-deadline-tracker", cat: "transactions", files: 1, desc: "Build a deadline tracker for a purchase agreement so nothing gets missed before closing." },
  { slug: "fair-housing-compliance-check", cat: "transactions", files: 1, desc: "Review listing copy and ad language for Fair Housing compliance before it goes out." },
  { slug: "inspection-response-drafter", cat: "transactions", files: 1, desc: "Help draft a reasonable, well-organized response to an inspection request." },
  { slug: "title-issue-explainer", cat: "transactions", files: 1, desc: "Explain a title issue to a client in plain language and outline the resolution path." },
  { slug: "closing-gift-planner", cat: "transactions", files: 1, desc: "Plan a closing gift and thank-you sequence that fits your brand and budget." },

  { slug: "brand-bible", cat: "systems", files: 1, desc: "Define your voice, values, and ideal client to guide every piece of content you create." },
  { slug: "content-engine", cat: "systems", files: 1, desc: "Generate a 60-day SEO and GEO blog content strategy from your Brand Bible." },
  { slug: "offer-builder", cat: "systems", files: 1, desc: "Build a grand-slam offer for a listing, a lead magnet, or a recruiting pitch that is hard to say no to." },
  { slug: "ai-systems-audit", cat: "systems", files: 1, desc: "Audit your current follow-up process and flag where AI can pick up the manual work." },
  { slug: "weekly-scorecard-builder", cat: "systems", files: 1, desc: "Build a weekly production scorecard tracking the activities that actually drive revenue." },

  { slug: "lake-home-marketing", cat: "lake", files: 2, desc: "Market a lake or cabin property around lifestyle — water access, dock, sunset views, and recreation." },
  { slug: "relocation-market-comparison", cat: "lake", files: 1, desc: "Compare cost-of-living and market conditions between two areas for a relocating buyer." },
  { slug: "cabin-season-checklist", cat: "lake", files: 1, desc: "A seasonal checklist for cabin owners — winterizing, dock removal, insurance considerations." },
  { slug: "up-north-faq", cat: "lake", files: 1, desc: "Answer the most common questions relocation buyers ask about life up north." },

  { slug: "buyer-showing-tour-planner", cat: "buyer", files: 1, desc: "Build a same-day showing itinerary with a smart route, time blocks, and a debrief template for every stop." },
  { slug: "property-comparison-builder", cat: "buyer", files: 1, desc: "Create a neutral side-by-side comparison of 2-4 homes your buyer is deciding between." },
  { slug: "first-time-buyer-guide", cat: "buyer", files: 1, desc: "A friendly, jargon-free walkthrough of the entire buying process for a first-time buyer." },
  { slug: "new-construction-buyer-checklist", cat: "buyer", files: 1, desc: "Contract red flags, upgrade decisions, and warranty questions for representing a new-construction buyer." },
  { slug: "objection-handling-roleplay", cat: "buyer", files: 1, desc: "Practice handling real buyer and seller objections in a low-stakes roleplay, then get specific feedback." },
  { slug: "open-house-visitor-script", cat: "buyer", files: 1, desc: "A day-of conversation script for greeting, qualifying, and following up with open house visitors." },

  { slug: "google-business-profile-optimizer", cat: "reputation", files: 1, desc: "Audit and improve your Google Business Profile for local visibility and trust." },
  { slug: "review-request-response-manager", cat: "reputation", files: 1, desc: "Ask for reviews at the right moment, and respond to glowing or critical ones professionally." },
  { slug: "market-report-translator", cat: "reputation", files: 1, desc: "Turn raw market stats into a plain-English update for clients — email, social, or talking points." },
  { slug: "case-study-builder", cat: "reputation", files: 1, desc: "Turn a closed transaction into a compelling, fact-checked case study for your marketing." },
  { slug: "personal-business-plan-builder", cat: "reputation", files: 1, desc: "Break your annual production goal into quarterly, monthly, weekly, and daily targets — with an honest reality check." },

  { slug: "divorce-sale-guide", cat: "niche", files: 1, desc: "Navigate representing clients through a divorce sale with neutral communication and clear representation." },
  { slug: "probate-estate-sale-guide", cat: "niche", files: 1, desc: "Support an executor or heir selling an inherited property with sensitivity and a document checklist." },
  { slug: "senior-downsizing-guide", cat: "niche", files: 1, desc: "A sensitive framework and logistics checklist for helping a senior client downsize from a long-time home." },
  { slug: "investment-property-analysis", cat: "niche", files: 1, desc: "Run a transparent cap rate, cash flow, and cash-on-cash return analysis for an investment property." },
  { slug: "vendor-referral-list-builder", cat: "niche", files: 1, desc: "Organize your trusted vendor list — inspectors, lenders, contractors — into a clean client handout." },
];
