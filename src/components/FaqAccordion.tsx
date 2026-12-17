"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { toBn } from "@/lib/format";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              isOpen
                ? "border-forest/20 bg-white shadow-[0_22px_45px_-34px_rgba(18,61,47,0.5)]"
                : "border-line bg-paper hover:border-forest/15"
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex((current) => (current === index ? null : index))}
                className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold transition-colors duration-300 ${
                      isOpen ? "bg-forest text-cream" : "bg-forest/[0.07] text-forest"
                    }`}
                  >
                    {toBn(index + 1)}
                  </span>
                  <span className="font-display text-[1.08rem] font-semibold leading-snug text-ink sm:text-[1.15rem]">
                    {item.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-forest bg-forest text-cream"
                      : "border-forest/15 bg-cream text-forest"
                  }`}
                >
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[3.85rem] text-[15px] leading-[1.9] text-muted sm:px-6 sm:pb-6 sm:pl-[4.15rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
