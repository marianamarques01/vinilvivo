"use client";

import { useState } from "react";

export type AccordionItemData = {
  question: string;
  answer: string;
};

/**
 * Accordion editorial — numeração italic serif ("01") em vez de sinal +/−,
 * hairline divisor, área de resposta discreta com barra dourada quando aberta.
 * Sem containers, sem contorno completo — mantém o registro editorial da marca.
 */
export function Accordion({
  items,
  startIndex = 0,
  theme = "light",
}: {
  items: AccordionItemData[];
  startIndex?: number;
  theme?: "light" | "dark";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = theme === "dark";

  return (
    <ul className={`border-t ${isDark ? "border-cream/12" : "border-ink/12"}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${startIndex + index}`;
        const buttonId = `faq-button-${startIndex + index}`;
        const number = String(startIndex + index + 1).padStart(2, "0");

        return (
          <li
            key={item.question}
            className={`border-b ${isDark ? "border-cream/12" : "border-ink/12"}`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full grid grid-cols-12 items-baseline gap-4 py-6 text-left transition-colors group"
              >
                <span
                  className={`col-span-2 sm:col-span-1 font-display italic text-lg sm:text-xl leading-none ${
                    isDark ? "text-gold-agulha" : "text-gold-deep"
                  }`}
                >
                  {number}
                </span>
                <span
                  className={`col-span-9 sm:col-span-10 font-display font-medium text-lg sm:text-xl leading-snug transition-colors ${
                    isDark
                      ? "text-cream group-hover:text-gold-agulha"
                      : "text-ink group-hover:text-gold-deep"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`col-span-1 justify-self-end font-lab text-sm sm:text-base leading-none transition-transform ${
                    isDark ? "text-cream/50" : "text-ink/50"
                  } ${isOpen ? "rotate-45" : ""}`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="grid grid-cols-12 gap-4 pb-8"
            >
              <div className="col-span-2 sm:col-span-1" aria-hidden="true">
                <span className="block h-px w-8 mt-2 bg-gold" />
              </div>
              <p
                className={`col-span-9 sm:col-span-10 whitespace-pre-line text-sm sm:text-base leading-relaxed max-w-2xl ${
                  isDark ? "text-cream/75" : "text-ink/75"
                }`}
              >
                {item.answer}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
