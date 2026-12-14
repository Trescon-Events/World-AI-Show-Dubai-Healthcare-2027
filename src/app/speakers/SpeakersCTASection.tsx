"use client";

import React from "react";

const Arrow = () => (
  <svg className="bb-btn-arrow w-4 h-4 flex-shrink-0 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

function Stat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="flex flex-col pr-2">
      <strong className="text-[24px] xl:text-[26px] font-bold leading-none tracking-tight tabular-nums" style={{ color }}>
        {value}
      </strong>
      <span className="mt-1.5 text-[10.5px] font-sans font-bold uppercase tracking-[0.12em] text-[#475D75] leading-snug">{label}</span>
    </div>
  );
}

export function SpeakersCTASection() {
  return (
    <section className="relative py-9 sm:py-11 lg:py-12 bg-[#E5F0F8] overflow-visible border-t border-[#CCE1F1]" id="cta">
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-7 items-stretch overflow-visible">
          <article className="relative p-10 max-sm:p-7 rounded-[12px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.05)] hover:border-[#0069B8] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-3 gap-3 mb-8 p-4 rounded-[8px] border border-[#CCE1F1] bg-[#F7F9FC] max-sm:grid-cols-1">
                <Stat value="300+" label="Decision-makers" color="#0069B8" />
                <Stat value="60+" label="Speakers & hosted VIPs" color="#0069B8" />
                <Stat value="2–3 Jun 2027" label="Dubai" color="#08121E" />
              </div>
              <p className="m-0 text-[#334A63] text-[17px] leading-[1.65]">
                Delegate Pass: complimentary, by invitation, for qualified hospital, lab, payer and regulator leaders.
              </p>
            </div>
            <div className="mt-9 pt-6 border-t border-[#CCE1F1]">
              <a href="/dubai/healthcare/attend/delegate/" className="bb-btn-primary max-sm:w-full">
                Apply for Delegate Pass <Arrow />
              </a>
            </div>
          </article>

          <article className="relative p-10 max-sm:p-7 rounded-[12px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.05)] hover:border-[#0069B8] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="grid grid-cols-2 gap-3 mb-8 p-4 rounded-[8px] border border-[#CCE1F1] bg-[#F7F9FC] max-sm:grid-cols-1">
                <Stat value="4–18 sqm" label="Stands for both days" color="#0069B8" />
                <Stat value="6–10" label="Hosted introductions" color="#0069B8" />
              </div>
              <p className="m-0 text-[#334A63] text-[17px] leading-[1.65]">
                Put your team in front of the named buyers who approve, reimburse and buy healthcare AI.
              </p>
            </div>
            <div className="mt-9 pt-6 border-t border-[#CCE1F1]">
              <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-primary max-sm:w-full">
                Enquire for Sponsorship <Arrow />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
