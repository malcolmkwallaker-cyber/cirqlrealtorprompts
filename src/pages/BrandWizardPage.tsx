import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ImagePlus, Sparkles } from "lucide-react";
import { ProgressBar } from "../components/ui/ProgressBar";
import { Button } from "../components/ui/Button";
import { TextField, TextAreaField, SelectField, ChipsField, ToggleField } from "../components/ui/FormField";
import { useBrandStore, EMPTY_BRAND_PROFILE } from "../store/brandStore";
import { useAuthStore } from "../store/authStore";
import { useUiStore } from "../store/uiStore";
import type { BrandProfile, BrandVoiceTrait, Platform } from "../types";

const VOICE_TRAIT_OPTIONS: { label: string; value: BrandVoiceTrait }[] = [
  { label: "Friendly", value: "friendly" },
  { label: "Professional", value: "professional" },
  { label: "Conversational", value: "conversational" },
  { label: "Direct", value: "direct" },
  { label: "Humorous", value: "humorous" },
  { label: "Luxury", value: "luxury" },
  { label: "Educational", value: "educational" },
  { label: "Calm", value: "calm" },
  { label: "Bold", value: "bold" },
  { label: "Local", value: "local" },
];

const PLATFORM_OPTIONS: { label: string; value: Platform }[] = [
  { label: "MLS", value: "mls" },
  { label: "Facebook", value: "facebook" },
  { label: "Instagram", value: "instagram" },
  { label: "TikTok", value: "tiktok" },
  { label: "YouTube", value: "youtube" },
  { label: "LinkedIn", value: "linkedin" },
  { label: "Email", value: "email" },
  { label: "Text Message", value: "text" },
  { label: "Blog", value: "blog" },
  { label: "Google Business Profile", value: "gbp" },
];

const STEP_TITLES = ["Business Information", "Real Estate Business", "Brand Voice", "Branding", "Platforms"];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function BrandWizardPage() {
  const existingProfile = useBrandStore((s) => s.profile);
  const updateProfile = useBrandStore((s) => s.updateProfile);
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const pushToast = useUiStore((s) => s.pushToast);
  const navigate = useNavigate();

  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<BrandProfile>({ ...EMPTY_BRAND_PROFILE, ...existingProfile });

  function patch(partial: Partial<BrandProfile>) {
    setForm((prev) => ({ ...prev, ...partial }));
  }

  const isLastStep = stepIndex === STEP_TITLES.length - 1;

  function handleNext() {
    if (isLastStep) {
      updateProfile(form);
      completeOnboarding();
      pushToast("Brand profile saved");
      navigate("/dashboard");
    } else {
      setStepIndex((i) => i + 1);
    }
  }

  function handleSkip() {
    navigate("/dashboard");
  }

  return (
    <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-ink)]">Set up your brand profile</h1>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">Every skill uses this to sound like you.</p>
        </div>
        <button onClick={handleSkip} className="text-sm font-medium text-[var(--color-ink-faint)] hover:text-[var(--color-ink)]">
          Skip for now
        </button>
      </div>

      <div className="mb-8">
        <ProgressBar value={stepIndex + 1} max={STEP_TITLES.length} label={STEP_TITLES[stepIndex]} />
      </div>

      {stepIndex === 0 && (
        <div className="flex flex-col gap-5">
          <TextField label="Full name" value={form.fullName} onChange={(v) => patch({ fullName: v })} placeholder="Jordan Ellis" />
          <TextField label="Team or brokerage" value={form.teamOrBrokerage} onChange={(v) => patch({ teamOrBrokerage: v })} placeholder="Lakeside Realty Group" />
          <TextField label="Job title" value={form.jobTitle} onChange={(v) => patch({ jobTitle: v })} placeholder="Real Estate Agent" />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Phone" value={form.phone} onChange={(v) => patch({ phone: v })} placeholder="(555) 123-4567" />
            <TextField label="Email" type="email" value={form.email} onChange={(v) => patch({ email: v })} placeholder="you@example.com" />
          </div>
          <TextField label="Website" value={form.website} onChange={(v) => patch({ website: v })} placeholder="www.yoursite.com" />
          <TextField label="Primary market" value={form.primaryMarket} onChange={(v) => patch({ primaryMarket: v })} placeholder="Brainerd Lakes Area, MN" />
          <TextAreaField label="Service areas" value={form.serviceAreas} onChange={(v) => patch({ serviceAreas: v })} placeholder="List the towns or regions you serve" rows={3} />
        </div>
      )}

      {stepIndex === 1 && (
        <div className="flex flex-col gap-5">
          <TextAreaField label="Main client types" value={form.clientTypes} onChange={(v) => patch({ clientTypes: v })} placeholder="First-time buyers, move-up families, lake buyers" rows={2} />
          <TextAreaField label="Property specialties" value={form.propertySpecialties} onChange={(v) => patch({ propertySpecialties: v })} placeholder="Lake homes, new construction, condos" rows={2} />
          <TextField label="Typical price range" value={form.priceRange} onChange={(v) => patch({ priceRange: v })} placeholder="$300k - $750k" />
          <SelectField
            label="Focus"
            value={form.focus}
            onChange={(v) => patch({ focus: v as BrandProfile["focus"] })}
            options={[
              { label: "Buyer-focused", value: "buyer" },
              { label: "Seller-focused", value: "seller" },
              { label: "Balanced", value: "balanced" },
            ]}
          />
          <TextField label="Years in business" value={form.yearsInBusiness} onChange={(v) => patch({ yearsInBusiness: v })} placeholder="7" />
          <TextAreaField label="Main lead sources" value={form.leadSources} onChange={(v) => patch({ leadSources: v })} placeholder="Referrals, Zillow, sphere of influence" rows={2} />
        </div>
      )}

      {stepIndex === 2 && (
        <div className="flex flex-col gap-5">
          <ChipsField
            label="Brand voice traits"
            value={form.voiceTraits}
            onChange={(v) => patch({ voiceTraits: v as BrandVoiceTrait[] })}
            options={VOICE_TRAIT_OPTIONS}
            helpText="Pick as many as feel right — skills blend these together."
          />
          <TextAreaField label="Common phrases" value={form.commonPhrases} onChange={(v) => patch({ commonPhrases: v })} placeholder="Phrases you say often" rows={2} />
          <TextAreaField label="Words to avoid" value={form.wordsToAvoid} onChange={(v) => patch({ wordsToAvoid: v })} placeholder="Words or phrases you never want used" rows={2} />
          <TextField label="Preferred calls to action" value={form.preferredCTAs} onChange={(v) => patch({ preferredCTAs: v })} placeholder={`"Reach out anytime", "Let's chat"`} />
          <TextAreaField label="Sample of your writing" value={form.writingSample} onChange={(v) => patch({ writingSample: v })} placeholder="Paste an email or post you've written" rows={4} />
          <ToggleField label="Emojis allowed" checked={form.emojisAllowed} onChange={(v) => patch({ emojisAllowed: v })} />
          <SelectField
            label="Punctuation & formatting"
            value={form.punctuationStyle}
            onChange={(v) => patch({ punctuationStyle: v as BrandProfile["punctuationStyle"] })}
            options={[
              { label: "Minimal", value: "minimal" },
              { label: "Standard", value: "standard" },
              { label: "Expressive", value: "expressive" },
            ]}
          />
        </div>
      )}

      {stepIndex === 3 && (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <ImageUploadField label="Logo" value={form.logoDataUrl} onChange={(v) => patch({ logoDataUrl: v })} />
            <ImageUploadField label="Headshot" value={form.headshotDataUrl} onChange={(v) => patch({ headshotDataUrl: v })} />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <ColorField label="Primary color" value={form.primaryColor} onChange={(v) => patch({ primaryColor: v })} />
            <ColorField label="Secondary color" value={form.secondaryColor} onChange={(v) => patch({ secondaryColor: v })} />
            <ColorField label="Accent color" value={form.accentColor} onChange={(v) => patch({ accentColor: v })} />
          </div>
          <TextAreaField label="Brokerage disclosure" value={form.brokerageDisclosure} onChange={(v) => patch({ brokerageDisclosure: v })} placeholder="Required disclosure text for your brokerage" rows={2} />
          <TextAreaField label="Fair Housing / compliance language" value={form.complianceLanguage} onChange={(v) => patch({ complianceLanguage: v })} placeholder="Standard compliance statement to include" rows={2} />
        </div>
      )}

      {stepIndex === 4 && (
        <div className="flex flex-col gap-5">
          <ChipsField
            label="Which outputs do you commonly need?"
            value={form.platforms}
            onChange={(v) => patch({ platforms: v as Platform[] })}
            options={PLATFORM_OPTIONS}
          />
          <div className="rounded-xl border border-teal-400/25 bg-teal-400/[0.06] p-4 text-sm text-teal-200">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              <Sparkles size={16} /> You're set
            </div>
            Every skill will now use this profile automatically — you can update it anytime from your dashboard.
          </div>
        </div>
      )}

      <div className="mt-9 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => setStepIndex((i) => Math.max(0, i - 1))} disabled={stepIndex === 0}>
          <ArrowLeft size={16} /> Back
        </Button>
        <Button onClick={handleNext}>
          {isLastStep ? (
            <>
              <Check size={16} /> Finish Setup
            </>
          ) : (
            <>
              Next <ArrowRight size={16} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function ImageUploadField({ label, value, onChange }: { label: string; value: string | null; onChange: (v: string | null) => void }) {
  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">{label}</span>
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-raised)] px-4 py-3 hover:border-teal-400/50">
        {value ? (
          <img src={value} alt="" className="h-10 w-10 rounded-lg object-cover" />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-[var(--color-ink-faint)]">
            <ImagePlus size={18} />
          </div>
        )}
        <span className="text-sm text-[var(--color-ink-muted)]">{value ? "Replace image" : "Upload image"}</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            const dataUrl = await readFileAsDataUrl(file);
            onChange(dataUrl);
          }}
        />
      </label>
    </div>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">{label}</label>
      <div className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] px-3 py-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-8 cursor-pointer rounded border-none bg-transparent"
          aria-label={label}
        />
        <span className="text-sm text-[var(--color-ink-muted)]">{value}</span>
      </div>
    </div>
  );
}
