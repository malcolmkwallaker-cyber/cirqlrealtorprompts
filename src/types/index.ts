/**
 * Central data model for Cirql. Shapes here are the contract the whole app
 * (mock services, demo auth, UI) builds against, so swapping in real
 * backends later (Supabase/Auth0, a generation API, Stripe) means
 * implementing these interfaces rather than re-shaping the UI.
 */

export type AccountType =
  | "visitor"
  | "demo"
  | "starter"
  | "pro"
  | "team_admin"
  | "team_member";

export interface User {
  id: string;
  name: string;
  email: string;
  accountType: AccountType;
  onboardingComplete: boolean;
  createdAt: string;
}

export type BrandVoiceTrait =
  | "friendly"
  | "professional"
  | "conversational"
  | "direct"
  | "humorous"
  | "luxury"
  | "educational"
  | "calm"
  | "bold"
  | "local";

export type Platform =
  | "mls"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "youtube"
  | "linkedin"
  | "email"
  | "text"
  | "blog"
  | "gbp";

export interface BrandProfile {
  // Business information
  fullName: string;
  teamOrBrokerage: string;
  jobTitle: string;
  phone: string;
  email: string;
  website: string;
  primaryMarket: string;
  serviceAreas: string;

  // Real estate business
  clientTypes: string;
  propertySpecialties: string;
  priceRange: string;
  focus: "buyer" | "seller" | "balanced";
  yearsInBusiness: string;
  leadSources: string;

  // Brand voice
  voiceTraits: BrandVoiceTrait[];
  commonPhrases: string;
  wordsToAvoid: string;
  preferredCTAs: string;
  writingSample: string;
  emojisAllowed: boolean;
  punctuationStyle: "minimal" | "standard" | "expressive";

  // Branding
  logoDataUrl: string | null;
  headshotDataUrl: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  brokerageDisclosure: string;
  complianceLanguage: string;

  // Platforms
  platforms: Platform[];

  completion: number;
  updatedAt: string;
}

export type SkillCategoryKey =
  | "listings"
  | "leads"
  | "cma"
  | "clients"
  | "social"
  | "recruiting"
  | "transactions"
  | "systems"
  | "lake"
  | "buyer"
  | "reputation"
  | "niche";

export interface SkillCategory {
  key: SkillCategoryKey;
  label: string;
  color: string;
  description: string;
}

export type AccessLevel = "starter" | "pro" | "team";

export type QuestionType = "text" | "textarea" | "select" | "chips" | "toggle";

export interface SkillQuestionOption {
  label: string;
  value: string;
}

export interface SkillQuestion {
  id: string;
  label: string;
  type: QuestionType;
  placeholder?: string;
  helpText?: string;
  example?: string;
  required?: boolean;
  options?: SkillQuestionOption[];
  multiple?: boolean;
}

export interface SkillQuestionStep {
  title: string;
  description?: string;
  questions: SkillQuestion[];
}

export interface SkillOutputTab {
  id: string;
  label: string;
}

export interface Skill {
  id: string;
  slug: string;
  name: string;
  legacySlug: string;
  category: SkillCategoryKey;
  shortDescription: string;
  fullDescription: string;
  whoItsFor: string;
  whenToUse: string;
  icon: string;
  estimatedTimeSavedMinutes: number;
  deliverables: string[];
  outputTabs: SkillOutputTab[];
  useCases: string[];
  keywords: string[];
  exampleInput: string;
  exampleOutput: string;
  featured: boolean;
  popularity: number;
  accessLevel: AccessLevel;
  steps: SkillQuestionStep[];
  hasCustomWorkflow: boolean;
}

export interface Generation {
  id: string;
  userId: string;
  skillId: string;
  title: string;
  inputData: Record<string, string | string[] | boolean | undefined>;
  outputData: Record<string, string>;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
}

export interface Playbook {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  includedSkillSlugs: string[];
  estimatedTimeSavedMinutes: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
