import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../../data/faq";
import { ADVICE_DISCLAIMER } from "../../data/compliance";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
      </div>
      <div className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        {FAQ_ITEMS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-[var(--color-ink)] sm:px-6"
              >
                {item.question}
                <ChevronDown size={18} className={`flex-shrink-0 text-[var(--color-ink-faint)] transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <div id={`faq-panel-${i}`} className="px-5 pb-5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:px-6">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-[var(--color-ink-faint)]">{ADVICE_DISCLAIMER}</p>
    </section>
  );
}
