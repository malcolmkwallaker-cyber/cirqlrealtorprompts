import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BrandProfile } from "../types";

/**
 * Brand profile persistence — PROTOTYPE STORAGE ONLY.
 * Backed by localStorage via zustand's persist middleware so the brand
 * setup wizard survives a refresh during the demo. Before production,
 * replace the storage layer with a real database table keyed by user id
 * (e.g. a `brand_profiles` table in Supabase/Postgres) so brand data is
 * tied to an authenticated account rather than a browser.
 */

export const EMPTY_BRAND_PROFILE: BrandProfile = {
  fullName: "",
  teamOrBrokerage: "",
  jobTitle: "",
  phone: "",
  email: "",
  website: "",
  primaryMarket: "",
  serviceAreas: "",

  clientTypes: "",
  propertySpecialties: "",
  priceRange: "",
  focus: "balanced",
  yearsInBusiness: "",
  leadSources: "",

  voiceTraits: ["friendly", "professional"],
  commonPhrases: "",
  wordsToAvoid: "",
  preferredCTAs: "",
  writingSample: "",
  emojisAllowed: true,
  punctuationStyle: "standard",

  logoDataUrl: null,
  headshotDataUrl: null,
  primaryColor: "#2dd4bf",
  secondaryColor: "#22d3ee",
  accentColor: "#a78bfa",
  brokerageDisclosure: "",
  complianceLanguage: "",

  platforms: ["mls", "facebook", "instagram", "email"],

  completion: 0,
  updatedAt: new Date(0).toISOString(),
};

const FIELD_WEIGHTS: (keyof BrandProfile)[] = [
  "fullName",
  "teamOrBrokerage",
  "phone",
  "email",
  "primaryMarket",
  "clientTypes",
  "propertySpecialties",
  "priceRange",
  "voiceTraits",
  "writingSample",
  "logoDataUrl",
  "platforms",
];

function computeCompletion(profile: BrandProfile): number {
  const filled = FIELD_WEIGHTS.filter((key) => {
    const value = profile[key];
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "boolean") return true;
    return Boolean(value && String(value).trim());
  }).length;
  return Math.round((filled / FIELD_WEIGHTS.length) * 100);
}

interface BrandState {
  profile: BrandProfile;
  hasProfile: boolean;
  updateProfile: (patch: Partial<BrandProfile>) => void;
  resetProfile: () => void;
}

export const useBrandStore = create<BrandState>()(
  persist(
    (set, get) => ({
      profile: EMPTY_BRAND_PROFILE,
      hasProfile: false,
      updateProfile: (patch) => {
        const next: BrandProfile = {
          ...get().profile,
          ...patch,
          updatedAt: new Date().toISOString(),
        };
        next.completion = computeCompletion(next);
        set({ profile: next, hasProfile: true });
      },
      resetProfile: () => set({ profile: EMPTY_BRAND_PROFILE, hasProfile: false }),
    }),
    { name: "cirql_brand_profile_v1" },
  ),
);
