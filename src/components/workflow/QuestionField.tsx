import { TextField, TextAreaField, SelectField, ChipsField, ToggleField } from "../ui/FormField";
import type { SkillQuestion } from "../../types";

interface QuestionFieldProps {
  question: SkillQuestion;
  value: string | string[] | boolean | undefined;
  onChange: (value: string | string[] | boolean) => void;
  error?: string;
}

export function QuestionField({ question, value, onChange, error }: QuestionFieldProps) {
  const helpText = question.helpText ?? (question.example ? `e.g., ${question.example}` : undefined);

  switch (question.type) {
    case "textarea":
      return (
        <TextAreaField
          label={question.label}
          value={typeof value === "string" ? value : ""}
          onChange={onChange}
          placeholder={question.placeholder}
          helpText={helpText}
          required={question.required}
          error={error}
        />
      );
    case "select":
      return (
        <SelectField
          label={question.label}
          value={typeof value === "string" ? value : ""}
          onChange={onChange}
          options={question.options ?? []}
          helpText={helpText}
          required={question.required}
          error={error}
        />
      );
    case "chips":
      return (
        <ChipsField
          label={question.label}
          value={Array.isArray(value) ? value : []}
          onChange={onChange}
          options={question.options ?? []}
          helpText={helpText}
          required={question.required}
        />
      );
    case "toggle":
      return (
        <ToggleField
          label={question.label}
          checked={Boolean(value)}
          onChange={onChange}
          helpText={helpText}
        />
      );
    default:
      return (
        <TextField
          label={question.label}
          value={typeof value === "string" ? value : ""}
          onChange={onChange}
          placeholder={question.placeholder}
          helpText={helpText}
          required={question.required}
          error={error}
        />
      );
  }
}
