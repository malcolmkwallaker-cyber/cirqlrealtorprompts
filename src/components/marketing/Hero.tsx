import { Sparkles, ShieldCheck } from "lucide-react";
import { LinkButton } from "../ui/Button";
import { InteractiveDemo } from "./InteractiveDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid-fade">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:px-8 lg:py-28">
        <div className="animate-fade-up">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold text-teal-300">
            <Sparkles size={14} /> AI-powered, built for real estate
          </span>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Your AI real estate assistant, built for the work agents actually do.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-ink-muted)]">
            Create listing marketing, lead follow-up, client communication, CMAs, social content, recruiting
            materials, and transaction resources without starting from scratch.
          </p>
          <p className="mt-4 max-w-xl text-sm font-medium text-[var(--color-ink)]">
            Choose a task, answer a few questions, and receive polished work customized to your brand.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <LinkButton to="/skills/listing-description-writer/run" size="lg">
              <Sparkles size={17} /> Try a Skill
            </LinkButton>
            <LinkButton to="/skills" variant="outline" size="lg">
              Explore the Library
            </LinkButton>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-[var(--color-ink-faint)]">
            <ShieldCheck size={16} className="text-teal-400" />
            Built for agents, teams, and brokerages. No complicated prompting required.
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <InteractiveDemo />
        </div>
      </div>
    </section>
  );
}
