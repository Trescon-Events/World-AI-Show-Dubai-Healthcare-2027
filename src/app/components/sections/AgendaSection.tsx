"use client";

import { useState, type ReactNode } from "react";
import { GradientText } from "../Shared";

export const themeItems = [
  {
    index: "01",
    name: "Detect",
    label: "01 Detect",
    day: "Day 1",
    question: "Which imaging AI is validated on GCC data and worth buying?",
    shortScope: "Imaging IT, triage, radiology and screening AI.",
    scope:
      "Enterprise imaging IT, acute and neuro triage AI, radiology AI and teleradiology, AI orchestration and marketplaces, breast and lung screening AI, cardiac and quantitative imaging AI, MSK imaging AI, and point-of-care ultrasound.",
    onTheAgenda: [
      "Day 1 keynote: Diagnostics at population scale",
      "Day 1 panel: enterprise imaging and pathology AI across hospital networks",
      "Day 1 fireside: imaging AI validated on GCC data",
      "Day 1 Roundtable 1 · Detect",
    ],
    solutionProviders:
      "Imaging systems and enterprise imaging IT; acute and neuro triage AI; radiology AI, teleradiology and reporting; radiology AI orchestration and marketplaces; cancer screening AI (breast, lung); cardiac and quantitative imaging AI; MSK imaging AI and point-of-care ultrasound.",
  },
  {
    index: "02",
    name: "Diagnose",
    label: "02 Diagnose",
    day: "Day 1",
    question: "How do labs move to digital pathology and AI-assisted diagnostics at scale?",
    shortScope: "Pathology AI, IVD and lab economics.",
    scope:
      "Whole-slide digital pathology and pathology AI, histopathology and cytopathology AI, automated IVD lab economics, core lab, haematology, microbiology, AMR tracking, and point-of-care diagnostics.",
    onTheAgenda: [
      "Day 1 panel: enterprise imaging and pathology AI across hospital networks",
      "Day 1 case study: lab economics, digital pathology and IVD in production",
      "Day 1 Roundtable 2 · Diagnose",
    ],
    solutionProviders:
      "Digital pathology and pathology AI; core lab, haematology, microbiology and point-of-care diagnostics.",
  },
  {
    index: "03",
    name: "Personalise",
    label: "03 Personalise",
    day: "Day 1",
    question: "How does genomic data become routine clinical decisions?",
    shortScope: "Genome programmes, pharmacogenomics, precision oncology.",
    scope:
      "National genome programmes, clinical pharmacogenomics, precision oncology, liquid biopsy, companion diagnostics, and biobank data integration.",
    onTheAgenda: [
      "Day 1 panel: the business of precision oncology and companion diagnostics",
      "Day 1 1:2 session: from a million genomes to clinical care",
      "Day 1 Roundtable 3 · Personalise",
    ],
    solutionProviders: "Genomics and precision medicine.",
  },
  {
    index: "04",
    name: "Reimburse",
    label: "04 Reimburse",
    day: "Day 1 and 2",
    question: "What does it take to get healthcare AI approved and paid for?",
    shortScope: "SaMD pathways, payer coverage, HTA, claims AI.",
    scope:
      "Federal EDE SaMD and IVD pathways, DoH and DHA clinical AI risk governance, payer coverage, HTA, outcome-based payment and tariff codes, and claims and revenue-cycle AI.",
    onTheAgenda: [
      "Day 1 government keynote: a trusted UAE pathway for AI diagnostics",
      "Day 1 fireside: clinical AI governance and value-based AI",
      "Day 1 panel: making diagnostic AI bankable",
      "Day 2 fireside: claims and revenue cycle AI",
      "Day 1 Roundtable 4 · Reimburse and Buy",
      "Day 2 Roundtable 2 · Population health and payer analytics",
    ],
    solutionProviders:
      "Payer coverage, HTA and tariff systems; claims, revenue cycle and admin AI.",
  },
  {
    index: "05",
    name: "Deliver and Buy",
    label: "05 Deliver and Buy",
    day: "Day 2",
    question: "How do hospitals run AI across the care pathway, and who funds it?",
    shortScope: "Ambient AI, population health, virtual care, workforce, procurement.",
    scope:
      "Ambient documentation and clinical copilots, population health and predictive care, virtual care and the digital front door, mental health and digital therapeutics, workforce and rostering AI, enterprise procurement and integration, and sovereign cloud and healthcare cybersecurity.",
    onTheAgenda: [
      "Day 2 keynotes: the AI-enabled hospital; running clinical AI safely",
      "Day 2 1:2 sessions: ambient documentation at scale; nursing, workforce and rostering AI",
      "Day 2 panels: the operations case for clinical AI; population health and predictive care; buying enterprise healthcare AI",
      "Day 2 case studies: virtual care and remote monitoring; mental health and digital therapeutics",
      "Day 2 Roundtables 1, 3 and 4",
    ],
    solutionProviders:
      "Ambient documentation, decision support and GenAI agents; population health, predictive and monitoring; virtual care, digital front door and patient engagement; mental health and digital therapeutics; nursing, workforce and rostering AI; systems integration, EHR and interoperability; sovereign cloud, data centres and AI compute; healthcare cybersecurity.",
  },
];

export const programmeAtAGlanceTiles = [
  { num: "6", title: "buyer-led panels", desc: "three a day, 40 minutes each" },
  { num: "10", title: "keynotes and fireside chats", desc: "a government keynote each morning" },
  { num: "8", title: "case studies and 1:2 sessions", desc: "each built around a named buyer" },
  { num: "8", title: "closed-door roundtables", desc: "four a day, 15–25 buyers each" },
  { num: "2", title: "closed-door VIP breakfasts", desc: "one each morning" },
  { num: "10", title: "showcase pitches", desc: "five 5-minute pitches each afternoon" },
];
export function AgendaSection({
  title = (
    <>
      Five pillars <GradientText>across two days.</GradientText>
    </>
  ),
  subtitle = "Five pillars",
  description = "Each pillar answers one question buyers must settle before healthcare AI scales.",
  showSixBlocks = true,
  showDetailedPillarMeta = false,
}: {
  title?: ReactNode;
  subtitle?: ReactNode | null;
  description?: ReactNode | null;
  showSixBlocks?: boolean;
  showDetailedPillarMeta?: boolean;
}) {
  const [expandedPillar, setExpandedPillar] = useState<number | null>(null);

  return (
    <section
      className="relative py-[100px] bg-[#F7F9FC] border-t border-[#CCE1F1] max-sm:py-[72px]"
      id="agenda"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Headings */}
        <div className="text-center max-w-[820px] mx-auto mb-[44px]">
          {subtitle && (
            <span className="inline-block font-sans text-[12px] uppercase tracking-[0.14em] text-[#0069B8] font-bold mb-3">
              {subtitle}
            </span>
          )}
          <h2
            data-aos="fade-up"
            className="m-0 text-center font-bold text-[#08121E] leading-[1.06] tracking-[-0.02em] text-[clamp(34px,4.5vw,52px)]"
          >
            {title}
          </h2>
          {description && (
            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-4 mb-0 text-center text-[#334A63] text-[17.5px] leading-[1.6]"
            >
              {description}
            </p>
          )}
        </div>

        {/* Five Expandable Pillar Cards (3 on top, 2 balanced on bottom on desktop) */}
        <div className="grid grid-cols-6 gap-5 items-stretch max-lg:grid-cols-2 max-sm:grid-cols-1">
          {themeItems.map((theme, idx) => {
            const isExpanded = showDetailedPillarMeta || expandedPillar === idx;
            return (
              <article
                key={theme.index}
                data-aos="fade-up"
                data-aos-delay={String((idx % 3) * 90)}
                onClick={() => {
                  if (!showDetailedPillarMeta) {
                    setExpandedPillar(expandedPillar === idx ? null : idx);
                  }
                }}
                className={`group relative flex h-full flex-col justify-between p-7 rounded-[10px] border transition-all duration-300 text-left bg-white ${
                  idx < 3 ? "col-span-2" : "col-span-3"
                } max-lg:col-span-1 ${
                  !showDetailedPillarMeta ? "cursor-pointer" : ""
                } ${
                  isExpanded
                    ? "border-[#F15928] shadow-[0_20px_48px_rgba(8,18,30,0.12)] -translate-y-0.5"
                    : "border-[#0069B8]/22 shadow-[0_12px_32px_rgba(8,18,30,0.06)] hover:border-[#0069B8]"
                }`}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] border border-[#CCE1F1] bg-[#F7F9FC] text-[#0069B8] font-sans text-[12px] font-bold uppercase tracking-[0.12em]">
                      <span className="text-[#F15928]">{theme.index}</span>
                      <span>{theme.name}</span>
                    </span>
                    <span className="text-[#475D75] font-mono text-[11.5px] font-semibold">({theme.day})</span>
                    {!showDetailedPillarMeta && (
                      <span className="text-[#475D75] font-mono text-[11.5px] px-2.5 py-1 rounded-[4px] border border-[#CCE1F1] bg-[#F7F9FC]">
                        {isExpanded ? "− Scope" : "+ Scope"}
                      </span>
                    )}
                  </div>

                  <h3 className="m-0 mb-3 font-bold text-[20px] leading-[1.3] text-[#08121E] group-hover:text-[#0069B8] transition-colors">
                    {theme.question}
                  </h3>

                  {!showDetailedPillarMeta && (
                    <p className="m-0 text-[#475D75] text-[14.5px] leading-[1.55]">
                      {theme.shortScope}
                    </p>
                  )}

                  <div
                    className={`grid transition-all duration-300 ease-out overflow-hidden ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100 mt-3 pt-4 border-t border-[#0069B8]/15"
                        : "grid-rows-[0fr] opacity-0 mt-0 pt-0 border-t border-transparent"
                    }`}
                  >
                    <div className="min-h-0 space-y-4 overflow-hidden">
                      <div>
                        <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#0069B8] font-bold mb-1">
                          Scope
                        </span>
                        <p className="m-0 text-[#334A63] text-[14.5px] leading-[1.6]">
                          {theme.scope}
                        </p>
                      </div>

                      {showDetailedPillarMeta && (
                        <>
                          <div>
                            <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#33B1BD] font-bold mb-1.5">
                              On the agenda
                            </span>
                            <ul className="m-0 pl-4 space-y-1 text-[#334A63] text-[14px] leading-[1.55]">
                              {theme.onTheAgenda.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#F15928] font-bold mb-1">
                              Solution providers
                            </span>
                            <p className="m-0 text-[#334A63] text-[14px] leading-[1.55]">
                              {theme.solutionProviders}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* S6 · Programme at a glance (Dark 6-Card Isometric Grid per Home Page feedback) */}
        {showSixBlocks && (
          <div className="mt-16 -mx-4 sm:-mx-8 lg:-mx-10 px-4 sm:px-8 lg:px-10 py-14 sm:py-16 rounded-[12px] bb-dark-backdrop border border-[#0069B8]/35">
            <div className="text-center mb-10">
              <span className="inline-block font-sans text-[12px] uppercase tracking-[0.14em] text-[#33B1BD] font-bold mb-2">
                Programme at a glance
              </span>
              <h3 className="m-0 text-center font-bold text-white leading-[1.08] tracking-[-0.02em] text-[clamp(28px,3.8vw,44px)]">
                Built to turn conversation into <span className="text-[#33B1BD]">pipeline.</span>
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {programmeAtAGlanceTiles.map((tile, idx) => {
                const icons = [
                  "/dubai/healthcare/images/programme/prog-01-panels.png",
                  "/dubai/healthcare/images/programme/prog-02-keynotes.png",
                  "/dubai/healthcare/images/programme/prog-03-cases.png",
                  "/dubai/healthcare/images/programme/prog-04-roundtables.png",
                  "/dubai/healthcare/images/programme/prog-05-breakfasts.png",
                  "/dubai/healthcare/images/programme/prog-06-pitches.png",
                ];
                return (
                  <div
                    key={tile.title}
                    data-aos="fade-up"
                    data-aos-delay={String((idx % 3) * 70)}
                    className="group relative flex items-center justify-between gap-4 p-6 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_18px_40px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 hover:border-[#009EAD] transition-all duration-300 overflow-hidden"
                  >
                    <div className="min-w-0 flex-1">
                      <strong className="block text-[#F15928] font-bold text-[34px] leading-none tabular-nums mb-2.5">
                        {tile.num}
                      </strong>
                      <h4 className="m-0 mb-1.5 text-white font-bold text-[16.5px] leading-snug">
                        {tile.title}
                      </h4>
                      <p className="m-0 text-[#CCE1F1] text-[13.5px] leading-[1.5]">
                        {tile.desc}
                      </p>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={icons[idx] ?? icons[0]}
                      alt=""
                      width={96}
                      height={96}
                      className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] shrink-0 rounded-[8px] object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      aria-hidden="true"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
