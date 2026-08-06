import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Tabs } from "../ui/Tabs";
import { Button } from "../ui/Button";
import { getSkillBySlug } from "../../data/skills";
import { generateForSkill } from "../../services/generationService";

const skill = getSkillBySlug("listing-description-writer")!;

const PRESETS = [
  { label: "Lake home", address: "128 Birch Point Rd, Pequot Lakes, MN", bestFeatures: "vaulted great room, wall of lake-facing windows, new dock", tone: "friendly" },
  { label: "In-town rambler", address: "45 Sunset Cove, Brainerd, MN", bestFeatures: "updated kitchen, fenced yard, walk to downtown", tone: "professional" },
  { label: "Luxury listing", address: "9 Ridgeline Ct, Wayzata, MN", bestFeatures: "chef's kitchen, private primary suite, heated 4-car garage", tone: "luxury" },
];

export function InteractiveDemo() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [activeTab, setActiveTab] = useState(skill.outputTabs[0].id);
  const [output, setOutput] = useState<Record<string, string> | null>(null);

  function runDemo(index: number) {
    setPresetIndex(index);
    setStatus("loading");
    setOutput(null);
    const preset = PRESETS[index];
    window.setTimeout(() => {
      const result = generateForSkill(
        skill,
        { address: preset.address, bestFeatures: preset.bestFeatures, tone: preset.tone },
        null,
      );
      setOutput(result);
      setActiveTab(skill.outputTabs[0].id);
      setStatus("done");
    }, 900);
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-pop)] sm:p-5">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-300">
        <Sparkles size={14} />
        Live product demonstration
      </div>

      <p className="mb-3 text-sm text-[var(--color-ink-muted)]">Pick a property, then watch Cirql draft five pieces of content at once.</p>

      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((preset, index) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => runDemo(index)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              presetIndex === index && status !== "idle"
                ? "border-teal-400/60 bg-teal-400/15 text-teal-300"
                : "border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {status === "idle" && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-raised)] px-6 py-10 text-center">
          <p className="text-sm text-[var(--color-ink-muted)]">Choose a property above to see Cirql generate MLS copy, social posts, an email, and a video script.</p>
          <Button size="sm" onClick={() => runDemo(0)}>
            <Sparkles size={15} /> Generate example
          </Button>
        </div>
      )}

      {status === "loading" && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] px-6 py-10 text-center">
          <Loader2 size={22} className="animate-spin text-teal-400" />
          <p className="text-sm text-[var(--color-ink-muted)]">Drafting MLS copy, social posts, an email, and a video script…</p>
        </div>
      )}

      {status === "done" && output && (
        <div>
          <Tabs tabs={skill.outputTabs} activeId={activeTab} onChange={setActiveTab} className="mb-3" />
          <div
            role="tabpanel"
            id={`tabpanel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            className="max-h-56 overflow-y-auto whitespace-pre-line rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-4 text-sm leading-relaxed text-[var(--color-ink-muted)]"
          >
            {output[activeTab]}
          </div>
          <p className="mt-3 text-xs text-[var(--color-ink-faint)]">Simulated demonstration output — try any skill yourself to generate real drafts.</p>
        </div>
      )}
    </div>
  );
}
