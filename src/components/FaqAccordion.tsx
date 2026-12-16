"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/pages";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[4px] bg-[#171B1E]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-[16px] font-medium text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-white transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-white/10 bg-[#111417] px-5 pb-4 pt-3 text-[15px] font-normal leading-relaxed text-[#DDDADA]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
