"use client";

import { GradientText } from "../Shared";

const days = [
  {
    id: "day-1-card",
    kicker: "Wednesday 2 June",
    title: "Diagnostics: approval, imaging, pathology and precision medicine",
    body: "For chiefs of radiology and pathology, lab directors, genomics heads, regulators and payers. The question every session answers: is it approved, is it validated here, will it be paid for?",
    button: "Day 1 Agenda",
    href: "/dubai/healthcare/agenda/agenda/#day-1",
    accent: "border-t-[#0069B8]",
  },
  {
    id: "day-2-card",
    kicker: "Thursday 3 June",
    title: "Care delivery and clinical operations",
    body: "For COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers and procurement. The question every session answers: does it work in the workflow, what did it change, what does it cost to run?",
    button: "Day 2 Agenda",
    href: "/dubai/healthcare/agenda/agenda/#day-2",
    accent: "border-t-[#F15928]",
  },
];

export function TwoDaysSection() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] border-t border-[#CCE1F1]" id="two-days">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-[900px] mb-10">
          <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] mb-3 text-[#0069B8]">
            Two days, built for two different rooms
          </span>
          <h2
            data-aos="fade-up"
            className="m-0 font-bold leading-[1.08] tracking-[-0.02em] text-[clamp(30px,4vw,48px)] mb-5 text-[#08121E]"
          >
            Day 1 gets it approved and reimbursed. <GradientText>Day 2 gets it deployed.</GradientText>
          </h2>
          <p data-aos="fade-up" data-aos-delay="80" className="m-0 text-[17px] leading-[1.65] max-sm:text-[15.5px] text-[#334A63]">
            The two days are deliberately built for two different rooms. Day 1 is the diagnostics day: it leads with regulatory approval and runs through imaging AI validated on GCC data, digital pathology and lab economics, precision medicine, and the payer evidence that makes diagnostic AI bankable. Day 2 is care delivery and clinical operations: ambient documentation and clinical copilots, population health and predictive care, claims and revenue cycle, virtual care and the digital front door, mental health, workforce, and enterprise procurement.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
          {days.map((day, idx) => (
            <article
              key={day.id}
              id={day.id}
              data-aos="fade-up"
              data-aos-delay={String(idx * 100)}
              className={`flex flex-col justify-between p-8 rounded-[10px] border border-t-4 ${day.accent} border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] transition-all duration-300 hover:-translate-y-1`}
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-[4px] border border-[#0069B8]/30 bg-[#0069B8]/10 text-[#0069B8] font-sans text-[11.5px] font-bold uppercase tracking-[0.12em] mb-4">
                  {day.kicker}
                </span>
                <h3 className="m-0 mb-4 font-extrabold text-[24px] leading-[1.25] text-[#08121E]">{day.title}</h3>
                <p className="m-0 mb-7 text-[15.5px] leading-[1.65] text-[#334A63]">{day.body}</p>
              </div>
              <div>
                <a href={day.href} className="bb-btn-primary">
                  {day.button} <span className="bb-btn-arrow">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}