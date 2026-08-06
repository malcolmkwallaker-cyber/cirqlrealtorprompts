import type { BrandProfile, Skill } from "../types";

/**
 * MOCK GENERATION SERVICE
 * ------------------------------------------------------------------
 * Everything in this file is template-based demonstration output —
 * there is no live AI model connected. It exists so the product can
 * be fully demoed end-to-end.
 *
 * TO CONNECT REAL AI GENERATION:
 * Replace the body of `generateForSkill` with a call to your backend
 * (e.g. POST /api/generate { skillId, answers, brandProfile }) that in
 * turn calls an LLM provider. Keep the same return shape —
 * Record<outputTabId, string> — and the rest of the app (ResultScreen,
 * WorkflowRunner, dashboard "recent generations") needs no changes.
 * Never call a model provider directly from the client with a secret
 * API key; that call belongs on a server you control.
 */

export type Answers = Record<string, string | string[] | boolean | undefined>;

function str(answers: Answers, id: string, fallback = ""): string {
  const v = answers[id];
  if (Array.isArray(v)) return v.join(", ");
  if (typeof v === "string") return v.trim() || fallback;
  return fallback;
}

function toneWord(tone: string): string {
  const map: Record<string, string> = {
    friendly: "warm and welcoming",
    professional: "polished and professional",
    conversational: "conversational",
    direct: "direct and to the point",
    luxury: "elevated and refined",
    bold: "confident and energetic",
  };
  return map[tone] ?? "friendly, professional";
}

function signature(brand: BrandProfile | null): string {
  if (!brand?.fullName) return "";
  const lines = [brand.fullName];
  if (brand.teamOrBrokerage) lines.push(brand.teamOrBrokerage);
  if (brand.phone) lines.push(brand.phone);
  return `\n\n${lines.join("\n")}`;
}

function disclosure(brand: BrandProfile | null): string {
  return brand?.brokerageDisclosure ? `\n\n${brand.brokerageDisclosure}` : "";
}

/* ---------------------------- Flagship skills ---------------------------- */

function generateListingDescription(answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const address = str(answers, "address", "this property");
  const bedsBaths = str(answers, "bedsBaths");
  const sqft = str(answers, "sqft");
  const bestFeatures = str(answers, "bestFeatures", "thoughtful updates throughout");
  const improvements = str(answers, "improvements");
  const setting = str(answers, "setting");
  const idealBuyer = str(answers, "idealBuyer", "the right buyer");
  const tone = toneWord(str(answers, "tone", "professional"));

  const factLine = [bedsBaths, sqft ? `${sqft} sq ft` : ""].filter(Boolean).join(" · ");

  const mls = [
    `Welcome to ${address}${factLine ? ` — a ${factLine} property` : ""} offering ${bestFeatures}.`,
    improvements ? `Recent updates include ${improvements}.` : "",
    setting ? `Set in ${setting}, this home is a great fit for ${idealBuyer}.` : `A great fit for ${idealBuyer}.`,
    `Written in a ${tone} tone — verify all facts before publishing.`,
  ]
    .filter(Boolean)
    .join(" ");

  const facebook = `🏡 Just for you: ${address}\n\n${bestFeatures}${improvements ? `, plus ${improvements}` : ""}.${setting ? ` Located in ${setting}.` : ""}\n\nWant the full details? Send us a message or comment below!`;

  const instagram = `New on the market 📍 ${address}\n${bestFeatures}\n${setting ? `📍 ${setting}\n` : ""}Tap the link in bio for the full tour. #JustListed #RealEstate`;

  const email = `Subject: Just Listed — ${address}\n\nHi there,\n\nI wanted to make sure you saw this one first: ${address}.\n\n${bestFeatures}${improvements ? `, with ${improvements}` : ""}.${setting ? ` It's set in ${setting} — a great fit for ${idealBuyer}.` : ""}\n\nWant to take a look in person? Just reply and I'll set up a time.${signature(brand)}${disclosure(brand)}`;

  const video = `[Video Script — ~45 seconds]\n\nOPEN on exterior: "This is ${address}."\n\nWALK toward entry: "${bestFeatures}."\n${improvements ? `CUT to updates: "${improvements}."\n` : ""}${setting ? `WIDE shot: "Set in ${setting}."\n` : ""}CLOSE on host: "If this feels like your next home, reach out — I'd love to show you around."`;

  return { mls, facebook, instagram, email, video };
}

function generateJustListedCampaign(answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const details = str(answers, "propertyDetails", "this property");
  const price = str(answers, "price", "an incredible price");
  const sellingPoints = str(answers, "sellingPoints", "so much to love");
  const openHouse = str(answers, "openHouse");
  const audience = str(answers, "targetAudience", "buyers in the area");
  const tone = toneWord(str(answers, "brandVoice", "friendly"));

  const facebook = `🏡 JUST LISTED — ${price}\n\n${details}\n\n${sellingPoints}.${openHouse ? `\n\n📅 Open House: ${openHouse}` : ""}\n\nTag someone who needs to see this!`;

  const instagram = `JUST LISTED ✨\n${price}\n${sellingPoints}\n${openHouse ? `🗓️ ${openHouse}\n` : ""}Swipe up or DM for details. #JustListed`;

  const reel = `[Reel Script — 15-20 sec]\n\nHOOK: "Just listed and priced at ${price} 👀"\nB-ROLL: exterior, then key rooms.\nVOICEOVER: "${sellingPoints}."\n${openHouse ? `TEXT OVERLAY: "${openHouse}"\n` : ""}CTA: "Link in bio for the full tour."`;

  const email = `Subject: Just Listed — ${price}\n\nHi,\n\nExcited to share a new listing: ${details}.\n\n${sellingPoints}.${openHouse ? `\n\nOpen House: ${openHouse}` : ""}\n\nWritten with a ${tone} tone for ${audience}. Reply if you'd like more info.${signature(brand)}${disclosure(brand)}`;

  const text = `Just listed at ${price}! ${sellingPoints}. ${openHouse ? `Open house ${openHouse}. ` : ""}Want the full details?`;

  const short = `Just listed: ${price}. ${sellingPoints}.`;

  return { facebook, instagram, reel, email, text, short };
}

function generateLeadFollowUp(answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const leadName = str(answers, "leadName", "there");
  const buyerOrSeller = str(answers, "buyerOrSeller", "buyer");
  const interest = str(answers, "interest", "your search");
  const timeline = str(answers, "timeline", "your timeline");
  const objections = str(answers, "objections");
  const tone = toneWord(str(answers, "agentTone", "friendly"));
  const agentName = brand?.fullName || "your agent";

  const firstText = `Hi ${leadName}, this is ${agentName}! Thanks for reaching out about ${interest}. Happy to help — what's the best way to connect, text or a quick call?`;

  const firstEmail = `Subject: Following up on ${interest}\n\nHi ${leadName},\n\nThanks for your interest — I'd love to help as your ${buyerOrSeller}'s agent on ${interest}. Based on what you shared, it sounds like ${timeline} is the goal.\n\nWould it help if I put together a few options to start? Happy to hop on a quick call too, whatever's easiest.${signature(brand)}${disclosure(brand)}`;

  const voicemail = `[Voicemail Script]\n\n"Hi ${leadName}, this is ${agentName} following up on ${interest}. No pressure at all — just wanted to introduce myself and see how I can help. Feel free to call or text me back whenever works for you."`;

  const schedule = `Day 0: First text + email\nDay 1: Follow-up call\nDay 3: Share 2-3 relevant options\nDay 7: Check-in touch\nDay 14: Value-add follow-up (market update or new listing)\nOngoing: Monthly nurture until ready`;

  const sevenDay = `Day 1: Intro text + email (see above)\nDay 2: Short check-in — "Any questions on what I sent over?"\nDay 4: Share a relevant listing or market note\nDay 6: Offer a specific next step — a call, a tour, or a CMA\nDay 7: Friendly recap — "Still here whenever you're ready, no rush."`;

  const longTerm = `Hi ${leadName}, it's been a bit since we connected about ${interest} — wanted to check in and see where things stand. ${objections ? `Last time, ${objections.toLowerCase()} was on your mind — happy to talk through that whenever helps. ` : ""}No pressure, just here when you're ready. Tone kept ${tone}.`;

  return { firstText, firstEmail, voicemail, schedule, sevenDay, longTerm };
}

function generateDifficultConversation(answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const whoInvolved = str(answers, "whoInvolved", "the other party");
  const whatHappened = str(answers, "whatHappened", "the situation that came up");
  const desiredOutcome = str(answers, "desiredOutcome", "a fair resolution for everyone");
  const importantFacts = str(answers, "importantFacts");
  const handleCarefully = str(answers, "handleCarefully");
  const tone = toneWord(str(answers, "tone", "calm"));

  const approach = `Lead with facts, not blame. Acknowledge ${whoInvolved}'s position on "${whatHappened}" before presenting your recommendation. Anchor the conversation around ${desiredOutcome}, and keep the tone ${tone} throughout.${handleCarefully ? ` Be especially careful with: ${handleCarefully}.` : ""}`;

  const call = `[Call Script]\n\n"Hi — thanks for taking the time to talk. I wanted to talk through ${whatHappened} directly. ${importantFacts ? `Here's what we know: ${importantFacts}. ` : ""}My goal here is ${desiredOutcome}, and I think there's a path that works for everyone. What are your thoughts?"`;

  const email = `Subject: Following up on ${whatHappened}\n\nHi,\n\nWanted to follow up in writing on ${whatHappened}. ${importantFacts ? `For reference: ${importantFacts}.` : ""}\n\nMy hope is we can land on ${desiredOutcome}. Happy to talk through any questions.${signature(brand)}${disclosure(brand)}`;

  const text = `Hi — following up on ${whatHappened}. Do you have a few minutes to talk today? Want to find a solution that works for everyone.`;

  const avoid = `Avoid: assigning blame, absolute language ("always," "never"), discussing other clients' situations, or committing to specifics you haven't confirmed with your broker.${handleCarefully ? ` Also stay mindful of: ${handleCarefully}.` : ""}`;

  const followup = `Confirm the agreed next step in writing within 24 hours. Check back in at the next natural milestone (inspection deadline, closing date, etc.) rather than waiting for them to reach out.`;

  return { approach, call, email, text, avoid, followup };
}

/* ---------------------------- Generic fallback ---------------------------- */

function generateGeneric(skill: Skill, answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const context = str(answers, "context", `this ${skill.name.toLowerCase()} task`);
  const keyDetails = str(answers, "keyDetails");
  const tone = toneWord(str(answers, "tone", "professional"));

  const draft = [
    `Here's a ${tone} draft for ${context}.`,
    keyDetails ? `Key details included: ${keyDetails}.` : "",
    `This covers what ${skill.name} is built to produce: ${skill.deliverables.join(", ").toLowerCase()}.`,
  ]
    .filter(Boolean)
    .join(" ") + signature(brand) + disclosure(brand);

  const secondTabId = skill.outputTabs[1]?.id ?? "alt";
  const alt = `Shorter version — ${context}${keyDetails ? `: ${keyDetails}` : ""}.`;

  return { draft, [secondTabId]: alt };
}

const GENERATORS: Record<string, (answers: Answers, brand: BrandProfile | null) => Record<string, string>> = {
  "listing-description-writer": generateListingDescription,
  "just-listed-post": generateJustListedCampaign,
  "lead-response-sprint": generateLeadFollowUp,
  "difficult-conversation-script": generateDifficultConversation,
};

export function generateForSkill(skill: Skill, answers: Answers, brand: BrandProfile | null): Record<string, string> {
  const generator = GENERATORS[skill.slug];
  if (generator) return generator(answers, brand);
  return generateGeneric(skill, answers, brand);
}

const VARIANT_OPENERS = [
  "Here's another take:",
  "Alternate version:",
  "One more option:",
];

export function regenerate(
  skill: Skill,
  answers: Answers,
  brand: BrandProfile | null,
): Record<string, string> {
  const base = generateForSkill(skill, answers, brand);
  const opener = VARIANT_OPENERS[Math.floor(Math.random() * VARIANT_OPENERS.length)];
  const [firstKey] = Object.keys(base);
  if (!firstKey) return base;
  return { ...base, [firstKey]: `${opener} ${base[firstKey]}` };
}

export type TransformMode = "shorten" | "conversational" | "professional" | "persuasive";

function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

export function transformText(text: string, mode: TransformMode): string {
  switch (mode) {
    case "shorten": {
      const sentences = splitSentences(text);
      const keep = Math.max(1, Math.ceil(sentences.length * 0.6));
      return sentences.slice(0, keep).join(" ");
    }
    case "conversational": {
      return text
        .replace(/\bWe are\b/g, "We're")
        .replace(/\bI am\b/g, "I'm")
        .replace(/\bdo not\b/gi, "don't")
        .concat(text.includes("!") ? "" : " Excited to help however I can!");
    }
    case "professional": {
      return text
        .replace(/!+/g, ".")
        .replace(/\b(awesome|amazing)\b/gi, "excellent")
        .trim();
    }
    case "persuasive": {
      return `${text} Homes like this move quickly — let's connect soon so you don't miss it.`;
    }
    default:
      return text;
  }
}
