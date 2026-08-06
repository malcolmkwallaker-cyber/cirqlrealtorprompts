import { useEffect, useState } from "react";
import {
  Copy,
  Files,
  Download,
  RefreshCw,
  Scissors,
  Smile,
  Briefcase,
  Megaphone,
  RotateCcw,
  Pencil,
  Eye,
  Heart,
} from "lucide-react";
import { Tabs } from "../ui/Tabs";
import { Button } from "../ui/Button";
import { transformText, type TransformMode } from "../../services/generationService";
import { useUiStore } from "../../store/uiStore";
import { REVIEW_REMINDER } from "../../data/compliance";
import type { Skill } from "../../types";

interface ResultScreenProps {
  skill: Skill;
  output: Record<string, string>;
  onRegenerate: () => void;
  onCreateAnother: () => void;
  onSave: () => void;
  saved: boolean;
  regenerating?: boolean;
}

const TRANSFORM_BUTTONS: { mode: TransformMode; label: string; icon: typeof Scissors }[] = [
  { mode: "shorten", label: "Shorten", icon: Scissors },
  { mode: "conversational", label: "More Conversational", icon: Smile },
  { mode: "professional", label: "More Professional", icon: Briefcase },
  { mode: "persuasive", label: "More Persuasive", icon: Megaphone },
];

export function ResultScreen({ skill, output, onRegenerate, onCreateAnother, onSave, saved, regenerating }: ResultScreenProps) {
  const [localOutput, setLocalOutput] = useState(output);
  const [activeTab, setActiveTab] = useState(skill.outputTabs[0]?.id);
  const [editMode, setEditMode] = useState(false);
  const pushToast = useUiStore((s) => s.pushToast);

  useEffect(() => {
    setLocalOutput(output);
  }, [output]);

  const activeText = localOutput[activeTab] ?? "";

  function updateActive(text: string) {
    setLocalOutput((prev) => ({ ...prev, [activeTab]: text }));
  }

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      pushToast(`${label} copied to clipboard`);
    } catch {
      pushToast("Couldn't access the clipboard — select and copy manually.", "error");
    }
  }

  function copyAll() {
    const combined = skill.outputTabs.map((tab) => `${tab.label}\n${"-".repeat(tab.label.length)}\n${localOutput[tab.id] ?? ""}`).join("\n\n");
    copy(combined, "Everything");
  }

  function download() {
    const combined = skill.outputTabs.map((tab) => `${tab.label}\n${"-".repeat(tab.label.length)}\n${localOutput[tab.id] ?? ""}`).join("\n\n");
    const blob = new Blob([combined], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${skill.slug}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast("Downloaded as a text file");
  }

  function applyTransform(mode: TransformMode) {
    updateActive(transformText(activeText, mode));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 px-2.5 py-1 text-xs font-semibold text-teal-300">
            <Eye size={13} /> Ready to review
          </span>
          <h1 className="text-2xl font-bold text-[var(--color-ink)]">{skill.name} — results</h1>
        </div>
        <Button variant={editMode ? "primary" : "outline"} size="sm" onClick={() => setEditMode((v) => !v)}>
          <Pencil size={14} /> {editMode ? "Editing" : "Edit Mode"}
        </Button>
      </div>

      <p className="mb-5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-200/90">
        {REVIEW_REMINDER}
      </p>

      <Tabs tabs={skill.outputTabs} activeId={activeTab} onChange={setActiveTab} className="mb-3" />

      <div role="tabpanel" id={`tabpanel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
        {editMode ? (
          <textarea
            value={activeText}
            onChange={(e) => updateActive(e.target.value)}
            rows={12}
            className="w-full resize-y rounded-2xl border border-teal-400/40 bg-[var(--color-bg-raised)] p-5 text-[15px] leading-relaxed text-[var(--color-ink)] outline-none focus:border-teal-400"
          />
        ) : (
          <div className="whitespace-pre-line rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-[15px] leading-relaxed text-[var(--color-ink)]">
            {activeText}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TRANSFORM_BUTTONS.map((btn) => (
          <Button key={btn.mode} variant="outline" size="sm" onClick={() => applyTransform(btn.mode)}>
            <btn.icon size={14} /> {btn.label}
          </Button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2.5 border-t border-[var(--color-border)] pt-6">
        <Button size="sm" onClick={() => copy(activeText, skill.outputTabs.find((t) => t.id === activeTab)?.label ?? "Text")}>
          <Copy size={14} /> Copy
        </Button>
        <Button variant="outline" size="sm" onClick={copyAll}>
          <Files size={14} /> Copy All
        </Button>
        <Button variant="outline" size="sm" onClick={onSave}>
          <Heart size={14} className={saved ? "fill-rose-400 text-rose-400" : ""} /> {saved ? "Saved" : "Save"}
        </Button>
        <Button variant="outline" size="sm" onClick={download}>
          <Download size={14} /> Download
        </Button>
        <Button variant="outline" size="sm" onClick={onRegenerate} disabled={regenerating}>
          <RefreshCw size={14} className={regenerating ? "animate-spin" : ""} /> Regenerate
        </Button>
        <Button variant="ghost" size="sm" onClick={onCreateAnother}>
          <RotateCcw size={14} /> Create Another Version
        </Button>
      </div>
    </div>
  );
}
