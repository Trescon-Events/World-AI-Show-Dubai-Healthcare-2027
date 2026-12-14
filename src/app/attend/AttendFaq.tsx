"use client";

import { useState } from "react";

export function AttendFaq({ faqs, theme = "light" }: { faqs: { q: string; a: string }[]; theme?: "dark" | "light" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const isLight = theme === "light";

  return (
    <div
      className={
        isLight
          ? "w-full mx-auto mt-10 p-6 border border-[#CCE1F1] rounded-[10px] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)]"
          : "w-full mx-auto mt-10 p-6 border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50"
      }
    >
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div className={`border-b last:border-b-0 ${isLight ? "border-[#CCE1F1]" : "border-[#0069B8]/25"}`} key={faq.q}>
            <button
              aria-controls={`attend-faq-${index}`}
              aria-expanded={isOpen}
              className={`w-full min-h-[68px] py-4 px-6 grid grid-cols-[1fr_24px] items-center gap-5 border-0 cursor-pointer bg-transparent text-left transition-colors duration-180 max-sm:px-3 ${
                isLight ? "text-[#08121E] hover:text-[#0069B8]" : "text-[#F7F9FC] hover:text-[#33B1BD]"
              }`}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              <strong className="text-[18px] font-bold max-sm:text-[16px]">{faq.q}</strong>
              <span
                className={`font-bold text-center block transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#F15928]" : isLight ? "text-[#475D75]" : "text-white/70"
                }`}
                aria-hidden="true"
              >
                ▼
              </span>
            </button>
            <div
              className={`grid transition-all duration-200 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 py-3" : "grid-rows-[0fr] opacity-0"
              }`}
              id={`attend-faq-${index}`}
            >
              <div className="overflow-hidden">
                <p className={`w-full px-6 pb-4 text-[15px] leading-relaxed max-sm:px-3 ${isLight ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
