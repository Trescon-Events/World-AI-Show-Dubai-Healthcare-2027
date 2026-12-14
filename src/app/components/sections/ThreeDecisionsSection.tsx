"use client";

import { GradientText } from "../Shared";

export const threeDecisionsData = [
  {
    key: "Approve",
    question:
      "Which AI tools regulators clear for use, and what do international reliance and local GCC validation require from vendors and hospitals?",
    inTheRoom:
      "Federal and emirate regulators, medical device and IVD registration leads, hospital chief quality and safety officers",
    accent: "border-t-[#0069B8]",
    badge: "text-[#0069B8] bg-[#0069B8]/10 border-[#0069B8]/30",
  },
  {
    key: "Reimburse",
    question:
      "What will payers cover, and on what clinical, health technology assessment and economic evidence?",
    inTheRoom:
      "Payer CMOs, heads of claims and medical management, utilisation management, actuarial and health insurance policy leads",
    accent: "border-t-[#009EAD]",
    badge: "text-[#33B1BD] bg-[#009EAD]/10 border-[#009EAD]/30",
  },
  {
    key: "Buy and deploy",
    question:
      "How do hospital groups and reference labs fund, standardise and run AI across the care pathway, beyond single-disease pilots?",
    inTheRoom:
      "Hospital group CEOs, COOs, CMOs, CFOs and CNOs, chiefs of radiology and pathology, lab directors, CIOs, procurement and biomedical heads",
    accent: "border-t-[#F15928]",
    badge: "text-[#F15928] bg-[#F15928]/10 border-[#F15928]/30",
  },
];

export function ThreeDecisionsSection({
  surface = "light",
}: {
  surface?: "light" | "dark";
}) {
  const isDark = surface === "dark";

  return (
    <section
      className={`relative py-[96px] max-sm:py-[68px] ${
        isDark ? "bg-[#08121E] border-t border-[#CCE1F1]" : "bg-white border-t border-[#CCE1F1]"
      }`}
      id="three-decisions"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-[880px] mb-12">
          <span
            className={`inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] mb-3 ${
              isDark ? "text-[#33B1BD]" : "text-[#0069B8]"
            }`}
          >
            The three decisions that matter
          </span>
          <h2
            data-aos="fade-up"
            className={`m-0 font-bold leading-[1.08] tracking-[-0.02em] text-[clamp(30px,4vw,48px)] mb-5 ${
              isDark ? "text-white" : "text-[#08121E]"
            }`}
          >
            Approved by regulators. Reimbursed by payers.{" "}
            <GradientText>Bought and deployed by hospital groups.</GradientText>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
          {threeDecisionsData.map((item, idx) => (
            <article
              key={item.key}
              data-aos="fade-up"
              data-aos-delay={String(idx * 100)}
              className={`flex flex-col justify-between p-7 rounded-[10px] border border-t-4 ${item.accent} transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? "border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                  : "border-[#CCE1F1] bg-[#F7F9FC] shadow-[0_12px_32px_rgba(8,18,30,0.06)]"
              }`}
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-[4px] border font-sans text-[11.5px] font-bold uppercase tracking-[0.12em] mb-4 ${item.badge}`}
                >
                  {item.key}
                </span>
                <h3
                  className={`m-0 mb-5 font-extrabold text-[20px] leading-[1.35] ${
                    isDark ? "text-white" : "text-[#08121E]"
                  }`}
                >
                  {item.question}
                </h3>
              </div>

              <div
                className={`pt-4 border-t ${
                  isDark ? "border-[#0069B8]/25" : "border-[#0069B8]/15"
                }`}
              >
                <span
                  className={`block font-sans text-[11px] font-bold uppercase tracking-[0.12em] mb-1.5 ${
                    isDark ? "text-[#33B1BD]" : "text-[#0069B8]"
                  }`}
                >
                  In the room
                </span>
                <p
                  className={`m-0 text-[14.5px] leading-[1.58] ${
                    isDark ? "text-[#CCE1F1]" : "text-[#334A63]"
                  }`}
                >
                  {item.inTheRoom}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
