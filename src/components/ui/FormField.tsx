import { useId } from "react";
import clsx from "clsx";

const CONTROL_CLASSES =
  "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] px-4 py-3 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] outline-none transition-colors focus:border-teal-400";

interface FieldShellProps {
  label: string;
  helpText?: string;
  error?: string;
  required?: boolean;
  htmlFor: string;
  children: (describedById: string | undefined) => React.ReactNode;
}

function FieldShell({ label, helpText, error, required, htmlFor, children }: FieldShellProps) {
  const helpId = helpText ? `${htmlFor}-help` : undefined;
  const errorId = error ? `${htmlFor}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
        {label}
        {required && <span className="ml-1 text-teal-400">*</span>}
      </label>
      {children(describedBy)}
      {helpText && (
        <p id={helpId} className="mt-1.5 text-xs text-[var(--color-ink-faint)]">
          {helpText}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helpText?: string;
  error?: string;
  required?: boolean;
  type?: string;
}

export function TextField({ label, value, onChange, placeholder, helpText, error, required, type = "text" }: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell label={label} helpText={helpText} error={error} required={required} htmlFor={id}>
      {(describedBy) => (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={CONTROL_CLASSES}
        />
      )}
    </FieldShell>
  );
}

interface TextAreaFieldProps extends Omit<TextFieldProps, "type"> {
  rows?: number;
}

export function TextAreaField({ label, value, onChange, placeholder, helpText, error, required, rows = 4 }: TextAreaFieldProps) {
  const id = useId();
  return (
    <FieldShell label={label} helpText={helpText} error={error} required={required} htmlFor={id}>
      {(describedBy) => (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={clsx(CONTROL_CLASSES, "resize-y")}
        />
      )}
    </FieldShell>
  );
}

interface SelectOption {
  label: string;
  value: string;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  helpText?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}

export function SelectField({ label, value, onChange, options, helpText, error, required, placeholder = "Select one" }: SelectFieldProps) {
  const id = useId();
  return (
    <FieldShell label={label} helpText={helpText} error={error} required={required} htmlFor={id}>
      {(describedBy) => (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={clsx(CONTROL_CLASSES, "appearance-none")}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

interface ChipsFieldProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  options: SelectOption[];
  helpText?: string;
  required?: boolean;
}

export function ChipsField({ label, value, onChange, options, helpText, required }: ChipsFieldProps) {
  const id = useId();
  function toggle(v: string) {
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  }
  return (
    <div>
      <span id={id} className="mb-2 block text-sm font-semibold text-[var(--color-ink)]">
        {label}
        {required && <span className="ml-1 text-teal-400">*</span>}
      </span>
      <div role="group" aria-labelledby={id} className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(opt.value)}
              className={clsx(
                "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-teal-400/60 bg-teal-400/15 text-teal-300"
                  : "border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      {helpText && <p className="mt-1.5 text-xs text-[var(--color-ink-faint)]">{helpText}</p>}
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  helpText?: string;
}

export function ToggleField({ label, checked, onChange, helpText }: ToggleFieldProps) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] px-4 py-3">
      <div>
        <label htmlFor={id} className="text-sm font-semibold text-[var(--color-ink)]">
          {label}
        </label>
        {helpText && <p className="mt-1 text-xs text-[var(--color-ink-faint)]">{helpText}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative h-6 w-11 flex-shrink-0 rounded-full transition-colors",
          checked ? "bg-teal-400" : "bg-white/10",
        )}
      >
        <span
          className={clsx(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform",
            checked && "translate-x-5",
          )}
        />
      </button>
    </div>
  );
}
