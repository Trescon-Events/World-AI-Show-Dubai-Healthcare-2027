"use client";

import { useState } from "react";

export function AttendFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="w-full mx-auto mt-12 p-6 border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div className="border-b border-[#0069B8]/25 last:border-b-0" key={faq.q}>
            <button
              aria-controls={`attend-faq-${index}`}
              aria-expanded={isOpen}
              className="w-full min-h-[68px] py-4 px-6 grid grid-cols-[1fr_24px] items-center gap-5 border-0 cursor-pointer text-[#F7F9FC] bg-transparent text-left hover:text-[#33B1BD] transition-colors duration-180 max-sm:px-3"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              type="button"
            >
              <strong className="text-[18px] font-extrabold max-sm:text-[16px]">{faq.q}</strong>
              <span
                className={`text-white/70 font-bold text-center block transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#F15928]" : ""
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
                <p className="w-full px-6 pb-4 text-[#CCE1F1] text-[15px] leading-relaxed max-sm:px-3">{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
