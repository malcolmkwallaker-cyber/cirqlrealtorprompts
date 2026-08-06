import type {
  Skill,
  SkillOutputTab,
  SkillQuestionOption,
  SkillQuestionStep,
  AccessLevel,
} from "../types";
import { RAW_CATALOG } from "./rawCatalog";
import { getCategory } from "./categories";
import { humanize } from "../lib/format";

/** Curated human-friendly names for slugs the auto-humanizer wouldn't get quite right. */
const NAME_OVERRIDES: Record<string, string> = {
  "listing-description-writer": "Listing Description Builder",
  "just-listed-post": "Just Listed Campaign",
  "lead-response-sprint": "New Lead Follow-Up Sequence",
  "cma-assistant": "CMA Presentation Assistant",
  "content-repurposer": "Social Content Repurposer",
  "difficult-conversation-script": "Difficult Conversation Coach",
  "open-house-invite": "Open House Promotion Kit",
  "content-calendar": "Monthly Content Planner",
  "caption-writer": "Social Caption Writer",
  "post-writer": "Standalone Post Writer",
  "fsbo-follow-up": "FSBO Follow-Up Sequence",
  "cma-assistant-2": "CMA Assistant",
};

/** Slugs that ship with a full, hand-built multi-step guided workflow. */
export const CUSTOM_WORKFLOW_SLUGS = [
  "listing-description-writer",
  "just-listed-post",
  "lead-response-sprint",
  "difficult-conversation-script",
];

const FEATURED_SLUGS = [
  "listing-description-writer",
  "just-listed-post",
  "lead-response-sprint",
  "cma-assistant",
  "content-repurposer",
  "difficult-conversation-script",
  "open-house-invite",
  "content-calendar",
];

const TONE_OPTIONS: SkillQuestionOption[] = [
  { label: "Friendly & warm", value: "friendly" },
  { label: "Professional & polished", value: "professional" },
  { label: "Conversational", value: "conversational" },
  { label: "Direct & concise", value: "direct" },
  { label: "Luxury & elevated", value: "luxury" },
  { label: "Bold & energetic", value: "bold" },
];

const PLATFORM_OPTIONS: SkillQuestionOption[] = [
  { label: "MLS", value: "mls" },
  { label: "Facebook", value: "facebook" },
  { label: "Instagram", value: "instagram" },
  { label: "Email", value: "email" },
  { label: "Text message", value: "text" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "TikTok", value: "tiktok" },
];

const CONTACT_METHOD_OPTIONS: SkillQuestionOption[] = [
  { label: "Text", value: "text" },
  { label: "Phone call", value: "call" },
  { label: "Email", value: "email" },
  { label: "All of the above", value: "all" },
];

const FOCUS_FORMAT_OPTIONS: SkillQuestionOption[] = [
  { label: "Phone call", value: "call" },
  { label: "Email", value: "email" },
  { label: "Text message", value: "text" },
  { label: "In person", value: "in_person" },
];

/** Full guided workflows for the four flagship skills, written to the exact spec. */
const CUSTOM_STEPS: Record<string, SkillQuestionStep[]> = {
  "listing-description-writer": [
    {
      title: "Property basics",
      description: "The facts that anchor everything else we write.",
      questions: [
        { id: "address", label: "Property address", type: "text", required: true, placeholder: "128 Birch Point Rd, Pequot Lakes, MN", example: "128 Birch Point Rd, Pequot Lakes, MN" },
        { id: "propertyType", label: "Property type", type: "select", required: true, options: [
          { label: "Single-family home", value: "single_family" },
          { label: "Lake or cabin property", value: "lake_cabin" },
          { label: "Condo or townhome", value: "condo" },
          { label: "Land / lot", value: "land" },
          { label: "Multi-family", value: "multi_family" },
        ] },
        { id: "bedsBaths", label: "Bedrooms and bathrooms", type: "text", required: true, placeholder: "4 bed / 3 bath", example: "4 bed / 3 bath" },
        { id: "sqft", label: "Square footage", type: "text", placeholder: "2,450 sq ft" },
        { id: "acreage", label: "Acreage (if applicable)", type: "text", placeholder: "1.2 acres" },
      ],
    },
    {
      title: "What makes it special",
      questions: [
        { id: "improvements", label: "Key improvements or updates", type: "textarea", placeholder: "New roof (2023), remodeled kitchen, new dock", helpText: "Anything recently replaced, renovated, or added." },
        { id: "bestFeatures", label: "Best features", type: "textarea", required: true, placeholder: "Vaulted great room, wall of lake-facing windows, primary suite on main", example: "Vaulted great room, wall of lake-facing windows, primary suite on main" },
        { id: "setting", label: "Setting or neighborhood", type: "textarea", placeholder: "Quiet cul-de-sac, walk to downtown, 200 ft of west-facing shoreline" },
      ],
    },
    {
      title: "Audience & voice",
      questions: [
        { id: "idealBuyer", label: "Ideal buyer", type: "text", placeholder: "Move-up family, retiree downsizing, weekend lake buyer" },
        { id: "tone", label: "Tone", type: "select", options: TONE_OPTIONS, required: true },
        { id: "platforms", label: "Platforms needed", type: "chips", multiple: true, options: PLATFORM_OPTIONS, required: true },
        { id: "avoid", label: "Words or claims to avoid", type: "textarea", placeholder: "Avoid \"perfect,\" avoid school district names, no age references", helpText: "We'll keep the copy Fair Housing-safe and steer clear of anything you flag here." },
      ],
    },
  ],
  "just-listed-post": [
    {
      title: "Property details",
      questions: [
        { id: "propertyDetails", label: "Property details", type: "textarea", required: true, placeholder: "3 bed / 2 bath rambler, 1,850 sq ft, updated kitchen, fenced yard", example: "3 bed / 2 bath rambler, 1,850 sq ft, updated kitchen, fenced yard" },
        { id: "price", label: "Price", type: "text", required: true, placeholder: "$389,900" },
        { id: "sellingPoints", label: "Main selling points", type: "textarea", required: true, placeholder: "Move-in ready, top-rated school district, walk to the lake" },
      ],
    },
    {
      title: "Open house & audience",
      questions: [
        { id: "openHouse", label: "Open house information", type: "text", placeholder: "Saturday 11am-1pm, or \"None scheduled yet\"" },
        { id: "targetAudience", label: "Target audience", type: "text", placeholder: "First-time buyers, growing families" },
        { id: "brandVoice", label: "Brand voice", type: "select", options: TONE_OPTIONS, required: true },
      ],
    },
  ],
  "lead-response-sprint": [
    {
      title: "Who's the lead",
      questions: [
        { id: "leadSource", label: "Lead source", type: "select", required: true, options: [
          { label: "Website / online form", value: "website" },
          { label: "Zillow / Realtor.com", value: "portal" },
          { label: "Open house sign-in", value: "open_house" },
          { label: "Referral", value: "referral" },
          { label: "Social media", value: "social" },
        ] },
        { id: "buyerOrSeller", label: "Buyer or seller", type: "select", required: true, options: [
          { label: "Buyer", value: "buyer" },
          { label: "Seller", value: "seller" },
          { label: "Both", value: "both" },
        ] },
        { id: "leadName", label: "Name", type: "text", required: true, placeholder: "Jordan Ellis" },
      ],
    },
    {
      title: "What they're looking for",
      questions: [
        { id: "interest", label: "Property or market interest", type: "textarea", placeholder: "3-bed homes under $450k near downtown, or \"selling their current home first\"" },
        { id: "timeline", label: "Timeline", type: "select", options: [
          { label: "As soon as possible", value: "asap" },
          { label: "1-3 months", value: "1_3_months" },
          { label: "3-6 months", value: "3_6_months" },
          { label: "Just browsing", value: "browsing" },
        ] },
        { id: "contactMethod", label: "Preferred contact method", type: "select", options: CONTACT_METHOD_OPTIONS, required: true },
      ],
    },
    {
      title: "Objections & tone",
      questions: [
        { id: "objections", label: "Known objections", type: "textarea", placeholder: "Worried about rates, needs to sell first, comparing agents" },
        { id: "agentTone", label: "Your tone", type: "select", options: TONE_OPTIONS, required: true },
      ],
    },
  ],
  "difficult-conversation-script": [
    {
      title: "The situation",
      questions: [
        { id: "whoInvolved", label: "Who is involved", type: "text", required: true, placeholder: "Seller (the Hendersons), buyer's agent" },
        { id: "whatHappened", label: "What happened", type: "textarea", required: true, placeholder: "Inspection found a $12k foundation issue; buyer wants a price reduction" },
      ],
    },
    {
      title: "What matters here",
      questions: [
        { id: "desiredOutcome", label: "Desired outcome", type: "textarea", placeholder: "Keep the deal together with a fair credit, not a full re-negotiation" },
        { id: "importantFacts", label: "Important facts", type: "textarea", placeholder: "Two contractor quotes came in under buyer's number; closing is in 3 weeks" },
        { id: "handleCarefully", label: "What should be handled carefully", type: "textarea", placeholder: "Seller is already stressed about the move; don't sound defensive" },
      ],
    },
    {
      title: "How to deliver it",
      questions: [
        { id: "format", label: "Communication format", type: "select", required: true, options: FOCUS_FORMAT_OPTIONS },
        { id: "tone", label: "Tone", type: "select", options: TONE_OPTIONS, required: true },
      ],
    },
  ],
};

const CUSTOM_OUTPUT_TABS: Record<string, SkillOutputTab[]> = {
  "listing-description-writer": [
    { id: "mls", label: "MLS Description" },
    { id: "facebook", label: "Facebook Post" },
    { id: "instagram", label: "Instagram Caption" },
    { id: "email", label: "Email Announcement" },
    { id: "video", label: "Video Script" },
  ],
  "just-listed-post": [
    { id: "facebook", label: "Facebook Post" },
    { id: "instagram", label: "Instagram Caption" },
    { id: "reel", label: "Reel Script" },
    { id: "email", label: "Email" },
    { id: "text", label: "Text Message" },
    { id: "short", label: "Short Version" },
  ],
  "lead-response-sprint": [
    { id: "firstText", label: "First Text" },
    { id: "firstEmail", label: "First Email" },
    { id: "voicemail", label: "Voicemail Script" },
    { id: "schedule", label: "Follow-Up Schedule" },
    { id: "sevenDay", label: "7-Day Sequence" },
    { id: "longTerm", label: "Long-Term Nurture" },
  ],
  "difficult-conversation-script": [
    { id: "approach", label: "Recommended Approach" },
    { id: "call", label: "Call Script" },
    { id: "email", label: "Email" },
    { id: "text", label: "Text Message" },
    { id: "avoid", label: "Key Points to Avoid" },
    { id: "followup", label: "Follow-Up Plan" },
  ],
};

/** Per-category defaults used for the ~70 skills that use the quick, single-step workflow. */
const CATEGORY_DEFAULT_TABS: Record<string, SkillOutputTab[]> = {
  listings: [{ id: "draft", label: "Draft" }, { id: "social", label: "Social Version" }],
  leads: [{ id: "draft", label: "Message" }, { id: "followup", label: "Follow-Up" }],
  cma: [{ id: "draft", label: "Summary" }, { id: "talkingPoints", label: "Talking Points" }],
  clients: [{ id: "draft", label: "Message" }, { id: "checklist", label: "Checklist" }],
  social: [{ id: "draft", label: "Draft" }, { id: "short", label: "Short Version" }],
  recruiting: [{ id: "draft", label: "Draft" }, { id: "followup", label: "Follow-Up" }],
  transactions: [{ id: "draft", label: "Draft" }, { id: "checklist", label: "Checklist" }],
  systems: [{ id: "draft", label: "Plan" }, { id: "next", label: "Next Steps" }],
  lake: [{ id: "draft", label: "Draft" }, { id: "social", label: "Social Version" }],
  buyer: [{ id: "draft", label: "Draft" }, { id: "checklist", label: "Checklist" }],
  reputation: [{ id: "draft", label: "Draft" }, { id: "short", label: "Short Version" }],
  niche: [{ id: "draft", label: "Draft" }, { id: "checklist", label: "Checklist" }],
};

const CATEGORY_EXAMPLES: Record<string, { input: string; output: string }> = {
  listings: {
    input: "3 bed / 2 bath rambler at 45 Sunset Cove, updated kitchen, 1,850 sq ft, walk to the lake.",
    output: "Tucked along a quiet cove just steps from the water, this beautifully updated 3-bedroom rambler pairs everyday comfort with an unbeatable lake-town location...",
  },
  leads: {
    input: "New Zillow lead, buyer, looking in the $350-450k range, wants to move within 3 months.",
    output: "Hi Jordan — thanks for reaching out about homes near downtown! I pulled together a few options in your range and would love to get you set up on a custom search...",
  },
  cma: {
    input: "1,900 sq ft lake home, 3 bed / 2 bath, 150 ft of shoreline, built 1998, updated dock in 2021.",
    output: "Based on five comparable lake properties sold in the last 6 months, this home is well-positioned between $612,000 and $648,000, with shoreline and dock condition as the key value drivers...",
  },
  clients: {
    input: "Seller anxious after two showings with no offers; wants an honest update.",
    output: "Hi Pat — wanted to give you an honest update after this week's showings. Feedback has been positive on the kitchen and yard, with a few buyers mentioning price relative to similar homes...",
  },
  social: {
    input: "Topic: why now might be a good time to sell, friendly tone, Instagram.",
    output: "Thinking about selling but not sure if now's the moment? Here are 3 signs it might be 👇...",
  },
  recruiting: {
    input: "Recruiting a 2-year agent frustrated with lack of mentorship at their current brokerage.",
    output: "I know what it's like to feel like you're figuring it out alone — that's exactly why our team is built around real mentorship, not just a higher split...",
  },
  transactions: {
    input: "Purchase agreement signed, closing in 30 days, inspection contingency due in 10 days.",
    output: "Day 1: Agreement executed. Day 10: Inspection contingency deadline. Day 17: Financing contingency deadline. Day 25: Final walkthrough...",
  },
  systems: {
    input: "Currently following up with leads manually, inconsistent within the first 24 hours.",
    output: "Biggest gap: new leads often wait 4+ hours for a first response. Recommended fix: an automated first-touch text within 5 minutes, then a same-day call block...",
  },
  lake: {
    input: "3 bed cabin on Gull Lake, west-facing, updated dock, sold as turnkey with furnishings.",
    output: "Golden-hour sunsets come standard at this turnkey Gull Lake cabin — west-facing views, a freshly updated dock, and everything you need to start making memories this summer...",
  },
  buyer: {
    input: "Buyer touring 4 homes Saturday, budget $400-450k, needs a home office.",
    output: "Saturday tour: 9:00am — 212 Maple (office nook, no garage). 10:15am — 88 Ridgeview (finished lower level office)...",
  },
  reputation: {
    input: "Google Business Profile has 12 reviews, hasn't been updated with recent listings.",
    output: "Quick wins: add 3 recently sold listings as posts, respond to your 2 most recent reviews, and update your service-area list to include Crosslake...",
  },
  niche: {
    input: "Estate sale, two adult children as co-executors, house has not been updated since the 1990s.",
    output: "A clear first step: schedule a joint walkthrough with both executors present so pricing and next steps are agreed on together from day one...",
  },
};

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

function buildGenericSteps(categoryLabel: string): SkillQuestionStep[] {
  return [
    {
      title: "Tell us the details",
      description: `A couple of quick questions and we'll draft this ${categoryLabel.toLowerCase()} task for you.`,
      questions: [
        {
          id: "context",
          label: "What's the situation or subject?",
          type: "textarea",
          required: true,
          placeholder: "Give us the key facts — address, names, or context this should be based on.",
        },
        {
          id: "keyDetails",
          label: "Anything specific to include?",
          type: "textarea",
          placeholder: "Optional — dates, numbers, names, or details you want front and center.",
        },
        {
          id: "tone",
          label: "Tone",
          type: "select",
          options: TONE_OPTIONS,
          required: true,
        },
      ],
    },
  ];
}

function estimateTimeSaved(files: number): number {
  return Math.min(60, 15 + files * 10);
}

function accessLevelFor(slug: string, featured: boolean): AccessLevel {
  if (["listing-description-writer", "just-listed-post", "caption-writer", "post-writer"].includes(slug)) {
    return "starter";
  }
  if (featured) return "pro";
  return "pro";
}

export const SKILLS: Skill[] = RAW_CATALOG.map((raw, index) => {
  const category = getCategory(raw.cat)!;
  const name = NAME_OVERRIDES[raw.slug] ?? humanize(raw.slug);
  const featured = FEATURED_SLUGS.includes(raw.slug);
  const hasCustomWorkflow = CUSTOM_WORKFLOW_SLUGS.includes(raw.slug);
  const steps = CUSTOM_STEPS[raw.slug] ?? buildGenericSteps(category.label);
  const outputTabs = CUSTOM_OUTPUT_TABS[raw.slug] ?? CATEGORY_DEFAULT_TABS[raw.cat];
  const example = CATEGORY_EXAMPLES[raw.cat];
  const timeSaved = estimateTimeSaved(raw.files);

  const deliverables = outputTabs.map((tab) => tab.label);

  return {
    id: raw.slug,
    slug: raw.slug,
    legacySlug: raw.slug,
    name,
    category: raw.cat,
    shortDescription: raw.desc,
    fullDescription: `${raw.desc} Answer a few guided questions and Cirql drafts polished, ready-to-review work in your brand voice — no blank page, no starting from scratch.`,
    whoItsFor: `Agents, teams, or brokerages working on ${category.label.toLowerCase()}.`,
    whenToUse: `Use this when you need to ${lowerFirst(raw.desc.replace(/\.$/, ""))}.`,
    icon: raw.cat,
    estimatedTimeSavedMinutes: timeSaved,
    deliverables,
    outputTabs,
    useCases: [category.description, raw.desc],
    keywords: [
      ...raw.slug.split("-"),
      ...category.label.toLowerCase().split(/\s+&?\s*/),
      raw.cat,
    ].filter(Boolean),
    exampleInput: example.input,
    exampleOutput: example.output,
    featured,
    popularity: 100 - index,
    accessLevel: accessLevelFor(raw.slug, featured),
    steps,
    hasCustomWorkflow,
  };
});

export function getSkillBySlug(slug: string): Skill | undefined {
  return SKILLS.find((s) => s.slug === slug);
}

export function getFeaturedSkills(): Skill[] {
  return FEATURED_SLUGS.map((slug) => getSkillBySlug(slug)!).filter(Boolean);
}

export function matchesQuery(skill: Skill, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    skill.name,
    skill.shortDescription,
    skill.fullDescription,
    skill.category,
    ...skill.deliverables,
    ...skill.useCases,
    ...skill.keywords,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

export function searchSkills(query: string, categoryKey?: string): Skill[] {
  return SKILLS.filter((skill) => {
    const matchesCategory = !categoryKey || categoryKey === "all" || skill.category === categoryKey;
    if (!matchesCategory) return false;
    return matchesQuery(skill, query);
  });
}
