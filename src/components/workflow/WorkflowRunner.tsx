import { useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import { ProgressBar } from "../ui/ProgressBar";
import { Button } from "../ui/Button";
import { QuestionField } from "./QuestionField";
import type { Answers } from "../../services/generationService";
import type { Skill } from "../../types";

interface WorkflowRunnerProps {
  skill: Skill;
  onComplete: (answers: Answers) => void;
  generating?: boolean;
}

export function WorkflowRunner({ skill, onComplete, generating }: WorkflowRunnerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const step = skill.steps[stepIndex];
  const isLastStep = stepIndex === skill.steps.length - 1;

  function setAnswer(id: string, value: string | string[] | boolean) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  }

  function validateStep(): boolean {
    const nextErrors: Record<string, string> = {};
    for (const q of step.questions) {
      if (!q.required) continue;
      const v = answers[q.id];
      const isEmpty = Array.isArray(v) ? v.length === 0 : !v || (typeof v === "string" && !v.trim());
      if (isEmpty) nextErrors[q.id] = "This field is required.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNext() {
    if (!validateStep()) return;
    if (isLastStep) {
      onComplete(answers);
    } else {
      setStepIndex((i) => i + 1);
    }
  }

  function handleBack() {
    setStepIndex((i) => Math.max(0, i - 1));
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <ProgressBar value={stepIndex + 1} max={skill.steps.length} label={`Step ${stepIndex + 1} of ${skill.steps.length}`} />
      </div>

      <h1 className="text-2xl font-bold text-[var(--color-ink)]">{step.title}</h1>
      {step.description && <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{step.description}</p>}

      <div className="mt-7 flex flex-col gap-6">
        {step.questions.map((q) => (
          <QuestionField key={q.id} question={q} value={answers[q.id]} onChange={(v) => setAnswer(q.id, v)} error={errors[q.id]} />
        ))}
      </div>

      <div className="mt-9 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={handleBack} disabled={stepIndex === 0}>
          <ArrowLeft size={16} /> Back
        </Button>
        <Button onClick={handleNext} disabled={generating}>
          {generating ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Generating...
            </>
          ) : isLastStep ? (
            <>
              <Sparkles size={16} /> Generate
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
