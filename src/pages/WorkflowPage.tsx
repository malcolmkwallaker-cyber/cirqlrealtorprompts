import { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { getSkillBySlug } from "../data/skills";
import { CategoryIcon } from "../lib/categoryIcons";
import { getCategory } from "../data/categories";
import { WorkflowRunner } from "../components/workflow/WorkflowRunner";
import { ResultScreen } from "../components/workflow/ResultScreen";
import { generateForSkill, regenerate, type Answers } from "../services/generationService";
import { useBrandStore } from "../store/brandStore";
import { useLibraryStore } from "../store/libraryStore";
import { useUiStore } from "../store/uiStore";
import type { Generation, Skill } from "../types";

type Phase = "form" | "generating" | "result";

export default function WorkflowPage() {
  const { slug } = useParams<{ slug: string }>();
  const skill = slug ? getSkillBySlug(slug) : undefined;

  if (!skill) {
    return <Navigate to="/skills" replace />;
  }

  return <WorkflowRunnerScreen skill={skill} />;
}

function WorkflowRunnerScreen({ skill }: { skill: Skill }) {
  const [phase, setPhase] = useState<Phase>("form");
  const [answers, setAnswers] = useState<Answers>({});
  const [output, setOutput] = useState<Record<string, string>>({});
  const [regenerating, setRegenerating] = useState(false);
  const [generationId, setGenerationId] = useState<string | null>(null);

  const brandProfile = useBrandStore((s) => s.profile);
  const addGeneration = useLibraryStore((s) => s.addGeneration);
  const updateGeneration = useLibraryStore((s) => s.updateGeneration);
  const toggleGenerationFavorite = useLibraryStore((s) => s.toggleGenerationFavorite);
  const generations = useLibraryStore((s) => s.generations);
  const pushToast = useUiStore((s) => s.pushToast);

  const savedGeneration = useMemo(() => generations.find((g) => g.id === generationId), [generations, generationId]);
  const category = getCategory(skill.category)!;

  function handleComplete(finalAnswers: Answers) {
    setAnswers(finalAnswers);
    setPhase("generating");
    window.setTimeout(() => {
      const result = generateForSkill(skill, finalAnswers, brandProfile);
      setOutput(result);
      const generation: Generation = {
        id: `gen_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        userId: "demo",
        skillId: skill.slug,
        title: `${skill.name} — ${new Date().toLocaleDateString()}`,
        inputData: finalAnswers,
        outputData: result,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        favorite: false,
      };
      addGeneration(generation);
      setGenerationId(generation.id);
      setPhase("result");
    }, 1100);
  }

  function handleRegenerate() {
    setRegenerating(true);
    window.setTimeout(() => {
      const result = regenerate(skill, answers, brandProfile);
      setOutput(result);
      if (generationId) updateGeneration(generationId, { outputData: result });
      setRegenerating(false);
      pushToast("Generated a new version");
    }, 900);
  }

  function handleCreateAnother() {
    setAnswers({});
    setOutput({});
    setGenerationId(null);
    setPhase("form");
  }

  function handleSave() {
    if (!generationId) return;
    toggleGenerationFavorite(generationId);
    pushToast(savedGeneration?.favorite ? "Removed from saved" : "Saved to your generations");
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]">
          <ArrowLeft size={15} /> All skills
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5" style={{ color: category.color }}>
            <CategoryIcon category={skill.category} size={20} />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: category.color }}>
              {category.label}
            </div>
            <h1 className="text-lg font-bold text-[var(--color-ink)]">{skill.name}</h1>
          </div>
        </div>
      </div>

      {phase === "form" && <WorkflowRunner skill={skill} onComplete={handleComplete} />}

      {phase === "generating" && (
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
          <Loader2 size={28} className="animate-spin text-teal-400" />
          <p className="text-[var(--color-ink-muted)]">Drafting your {skill.name.toLowerCase()}…</p>
        </div>
      )}

      {phase === "result" && (
        <ResultScreen
          skill={skill}
          output={output}
          onRegenerate={handleRegenerate}
          onCreateAnother={handleCreateAnother}
          onSave={handleSave}
          saved={Boolean(savedGeneration?.favorite)}
          regenerating={regenerating}
        />
      )}
    </div>
  );
}
