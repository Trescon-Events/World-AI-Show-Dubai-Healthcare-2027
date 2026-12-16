"use client";

import { useState, useMemo, useEffect } from "react";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import { StandardClosingBand } from "../components/sections/CTASection";
import { agendaSubNav } from "./subNav";

/* ── Doc 02: Overview Data ──────────────────────────────────── */
const dayComparison = {
  heading: "Split by buyer, not by topic.",
  intro:
    "A hospital group can send its radiology and pathology leaders on Day 1 and its operations, nursing and finance leaders on Day 2.",
  columns: ["Day 1 · Wed 2 June", "Day 2 · Thu 3 June"],
  rows: [
    {
      label: "Theme",
      day1: "Diagnostics: approval, imaging, pathology and precision medicine",
      day2: "Care delivery and clinical operations",
    },
    {
      label: "Who",
      day1: "Radiology and pathology chiefs, lab directors, genomics heads, regulators, payers",
      day2: "COOs, CMOs, CFOs, CNOs, CMIOs, digital health, payers, procurement",
    },
    {
      label: "The question",
      day1: "Is it approved, validated here, and paid for?",
      day2: "Does it work in the workflow, and what does it cost to run?",
    },
    {
      label: "Government voice",
      day1: "Federal device and IVD regulator",
      day2: "Emirate care-delivery and clinical governance authority",
    },
    {
      label: "Solutions in focus",
      day1: "Imaging, pathology, IVD, genomics",
      day2: "Ambient AI, population health, claims, virtual care, workforce, integration",
    },
  ],
};

const dailyRhythm = [
  { time: "08:30", text: "Registration and VIP breakfast" },
  { time: "09:30", text: "Government keynote, keynote and morning panel" },
  { time: "11:05", text: "Coffee, demos and hosted introductions" },
  { time: "11:45", text: "Firesides, panel and case study" },
  { time: "13:30", text: "Networking lunch" },
  { time: "14:30", text: "Keynote, case study and panel" },
  { time: "15:40", text: "Innovation Showcase" },
  { time: "16:15", text: "Closed-door roundtables, close 17:15" },
];

const formatCards = [
  {
    num: "6",
    title: "buyer-led panels",
    desc: "Three 40-minute panels a day with three to four buyers. At most one sponsor seat, never a sponsor majority.",
  },
  {
    num: "10",
    title: "keynotes and firesides",
    desc: "15-minute keynotes and 1:1 firesides. Each day opens with a government keynote, and that stage time is never sold.",
  },
  {
    num: "8",
    title: "case studies and 1:2 sessions",
    desc: "Co-presented with a hospital, lab or payer buyer and built on a real deployment, including the launch of the GCC Diagnostic AI Buyer Readiness Report 2027.",
  },
  {
    num: "8",
    title: "closed-door roundtables",
    desc: "Four parallel roundtables each afternoon, 15–25 buyers each, producing practical deployment guidance.",
  },
  {
    num: "2",
    title: "closed-door VIP breakfasts",
    desc: "One each morning for regulators and hospital, operations and payer leaders.",
  },
  {
    num: "10",
    title: "showcase pitches",
    desc: "Five 5-minute pitches to the full room each afternoon.",
  },
];

const editorialRuleText =
  "Every clinical session states the clinical or operational problem, the regulatory status, the deployment status, the supplier’s actual role, the controls applied and the measurable result. A pilot is called a pilot. A CE mark is not a UAE authorisation. A published trial result is not a local validation.";

const threeDecisions = [
  {
    title: "Approve",
    question:
      "Which AI tools do regulators clear for use, and what do international reliance and local GCC validation require?",
    room: "federal and emirate regulators, device and IVD registration leads, hospital quality and safety officers",
  },
  {
    title: "Reimburse",
    question: "What will payers cover, and on what clinical, HTA and economic evidence?",
    room: "payer CMOs, heads of claims and medical management, actuarial and policy leads",
  },
  {
    title: "Buy and deploy",
    question:
      "How do hospital groups and labs fund, standardise and run AI across the care pathway, beyond single-disease pilots?",
    room: "hospital group C-suite, radiology and pathology chiefs, lab directors, CIOs, procurement and biomedical heads",
  },
];

const summitIsNotCards = [
  {
    title: "Not an equipment trade show",
    desc: "No furniture, disposables or general supplies. Diagnostic and clinical AI, imaging IT, pathology, genomics and hospital operations only.",
  },
  {
    title: "Not a consumer wellness expo",
    desc: "Built for hospital groups, labs, payers and health authorities, not consumer gadgets.",
  },
  {
    title: "Not an academic symposium",
    desc: "Every session centres on validated tools, real turnaround and bankable reimbursement.",
  },
  {
    title: "Not a volume exhibition",
    desc: "Delegates are vetted to protect the buyer ratio, and sponsors are matched to named buyers in advance.",
  },
];

/* ── Doc 03: Why Dubai, Why June Data ───────────────────────── */
const marketCatalysts = [
  {
    title: "SaMD pathways",
    desc: "Federal clearance routes balancing international reliance with local validation.",
  },
  {
    title: "Value-based insurance",
    desc: "Payers and providers need HTA evidence and tariff pathways.",
  },
  {
    title: "Network standardisation",
    desc: "Hospital networks moving from point solutions to enterprise platforms.",
  },
  {
    title: "National genomics",
    desc: "Population genomics entering routine clinical workflows.",
  },
  {
    title: "Care-delivery pressure",
    desc: "Documentation burden, workforce gaps and claims leakage are board-level problems.",
  },
];

const verifiedBenchmarkCards = [
  {
    number: "USD 135B",
    meaning:
      "GCC healthcare spending projected by 2027, with MENA healthcare AI growing at a 43% CAGR.",
    source: "Frost & Sullivan / MENA Healthcare AI Market Analysis",
  },
  {
    number: "2×",
    meaning: "Access to stroke thrombectomy after AI imaging triage across 107 hospitals.",
    source: "The Lancet Digital Health",
  },
  {
    number: "27–41%",
    meaning: "Faster pathology review turnaround with AI-assisted digital pathology.",
    source: "Journal of Pathology Informatics / clinical pathology studies",
  },
  {
    number: "160,000+",
    meaning:
      "Pharmacogenomic reports live in the Abu Dhabi clinical network, across 180+ medications.",
    source: "Department of Health – Abu Dhabi / Malaffi",
  },
  {
    number: "50%+",
    meaning: "Of physicians’ working week spent on indirect tasks and documentation.",
    source: "American Medical Association Organizational Biopsy",
  },
  {
    number: "Law No. 2 of 2019",
    meaning:
      "UAE federal law requires in-country hosting of patient health data, connecting providers across the national health information exchanges.",
    source: "UAE Ministry of Health and Prevention",
  },
];

/* ── Doc 04: Two-day Agenda ─────────────────────────────────── */
type DayId = "day-1" | "day-2";

const dayTabs: {
  id: DayId;
  label: string;
  heading: string;
  intro: string;
}[] = [
  {
    id: "day-1",
    label: "Day 1 · Wed 2 June · Diagnostics",
    heading: "Day 1 · Diagnostics",
    intro: "Is it approved, is it validated here, will it be paid for?",
  },
  {
    id: "day-2",
    label: "Day 2 · Thu 3 June · Care delivery",
    heading: "Day 2 · Care delivery",
    intro: "Does it work in the workflow, what did it change, what does it cost to run?",
  },
];

const sessionTypes = [
  "All",
  "Keynote",
  "Fireside",
  "Panel",
  "Case study",
  "1:2",
  "Roundtable",
  "Showcase",
];

const pillarFilters = [
  "All",
  "Detect",
  "Diagnose",
  "Personalise",
  "Reimburse",
  "Deliver and Buy",
];

const allPillars = ["Detect", "Diagnose", "Personalise", "Reimburse", "Deliver and Buy"];

interface AgendaSessionItem {
  time: string;
  format: string;
  type: string;
  title: string;
  pillarLabel: string;
  pillars: string[];
}

const agendaByDay: Record<DayId, AgendaSessionItem[]> = {
  "day-1": [
    {
      time: "08:30",
      format: "Breakfast",
      type: "Breakfast",
      title: "Registration and closed-door VIP breakfast",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "09:30",
      format: "Government keynote",
      type: "Keynote",
      title: "A trusted UAE pathway for AI diagnostics: from discovery to diagnosis",
      pillarLabel: "Reimburse",
      pillars: ["Reimburse"],
    },
    {
      time: "09:50",
      format: "Keynote",
      type: "Keynote",
      title: "Diagnostics at population scale: from pilot to screening programme",
      pillarLabel: "Detect",
      pillars: ["Detect"],
    },
    {
      time: "10:05",
      format: "1:2 · report launch",
      type: "1:2",
      title: "GCC Diagnostic AI Buyer Readiness Report 2027",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "10:25",
      format: "Panel",
      type: "Panel",
      title: "Beyond single-disease tools: enterprise imaging and pathology AI across hospital networks",
      pillarLabel: "Detect · Diagnose",
      pillars: ["Detect", "Diagnose"],
    },
    {
      time: "11:05",
      format: "Networking",
      type: "Networking",
      title: "Coffee, live demos and hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "11:45",
      format: "Fireside",
      type: "Fireside",
      title: "Detect: imaging AI validated on GCC data",
      pillarLabel: "Detect",
      pillars: ["Detect"],
    },
    {
      time: "12:00",
      format: "Fireside",
      type: "Fireside",
      title: "Beyond the pilot: clinical AI governance and value-based AI",
      pillarLabel: "Reimburse",
      pillars: ["Reimburse"],
    },
    {
      time: "12:15",
      format: "Panel",
      type: "Panel",
      title: "The business of precision oncology and companion diagnostics",
      pillarLabel: "Personalise",
      pillars: ["Personalise"],
    },
    {
      time: "12:55",
      format: "Case study",
      type: "Case study",
      title: "Lab economics: digital pathology and IVD in production",
      pillarLabel: "Diagnose",
      pillars: ["Diagnose"],
    },
    {
      time: "13:10",
      format: "1:2",
      type: "1:2",
      title: "From a million genomes to clinical care",
      pillarLabel: "Personalise",
      pillars: ["Personalise"],
    },
    {
      time: "13:30",
      format: "Lunch",
      type: "Lunch",
      title: "Networking lunch with hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "14:30",
      format: "Keynote",
      type: "Keynote",
      title: "Integrated care: an AI-powered diagnostics and hospital ecosystem",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "14:45",
      format: "Case study",
      type: "Case study",
      title: "Clinical AI beyond the pilot",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "15:00",
      format: "Panel",
      type: "Panel",
      title: "Making diagnostic AI bankable: payment models, HTA, payer ROI and where capital flows next",
      pillarLabel: "Reimburse",
      pillars: ["Reimburse"],
    },
    {
      time: "15:40",
      format: "Showcase",
      type: "Showcase",
      title: "Innovation Showcase: five 5-minute pitches",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "16:15",
      format: "Roundtables",
      type: "Roundtable",
      title: "Four closed-door roundtables (below)",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "17:15",
      format: "Close",
      type: "Close",
      title: "Close of Day 1",
      pillarLabel: "—",
      pillars: [],
    },
  ],
  "day-2": [
    {
      time: "08:30",
      format: "Breakfast",
      type: "Breakfast",
      title: "Registration and closed-door operations breakfast",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "09:30",
      format: "Government keynote",
      type: "Keynote",
      title: "Clinical AI in care delivery: governance, safety and what providers must evidence",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "09:50",
      format: "Keynote",
      type: "Keynote",
      title: "The AI-enabled hospital: what actually changed across the care pathway",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "10:05",
      format: "1:2",
      type: "1:2",
      title: "Ambient documentation at scale: clinician time, Arabic and English accuracy, and cost",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "10:25",
      format: "Panel",
      type: "Panel",
      title: "The operations case for clinical AI: length of stay, throughput and what gets funded in 2028",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "11:05",
      format: "Networking",
      type: "Networking",
      title: "Coffee, live demos and hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "11:45",
      format: "Fireside",
      type: "Fireside",
      title: "The digital front door: access, booking and the no-show problem",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "12:00",
      format: "Fireside",
      type: "Fireside",
      title: "Claims and revenue cycle AI: denials, leakage and turnaround",
      pillarLabel: "Reimburse",
      pillars: ["Reimburse"],
    },
    {
      time: "12:15",
      format: "Panel",
      type: "Panel",
      title: "Population health and predictive care: risk stratification, chronic disease and the evidence payers accept",
      pillarLabel: "Deliver and Buy · Reimburse",
      pillars: ["Deliver and Buy", "Reimburse"],
    },
    {
      time: "12:55",
      format: "Case study",
      type: "Case study",
      title: "Virtual care and remote monitoring in production: enrolment, adherence and outcomes",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "13:10",
      format: "1:2",
      type: "1:2",
      title: "Nursing, workforce and rostering AI: the shift that actually gets filled",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "13:30",
      format: "Lunch",
      type: "Lunch",
      title: "Networking lunch with hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "14:30",
      format: "Keynote",
      type: "Keynote",
      title: "Running clinical AI safely: assurance, monitoring and the incident you have not had yet",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "14:45",
      format: "Case study",
      type: "Case study",
      title: "Mental health and digital therapeutics: referral, triage and measured outcomes",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "15:00",
      format: "Panel",
      type: "Panel",
      title: "Buying enterprise healthcare AI: consolidation, integration and exit rights",
      pillarLabel: "Deliver and Buy",
      pillars: ["Deliver and Buy"],
    },
    {
      time: "15:40",
      format: "Showcase",
      type: "Showcase",
      title: "Innovation Showcase: five 5-minute pitches",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "16:15",
      format: "Roundtables",
      type: "Roundtable",
      title: "Four closed-door roundtables (below)",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "17:15",
      format: "Close",
      type: "Close",
      title: "Close of the summit",
      pillarLabel: "—",
      pillars: [],
    },
  ],
};

const roundtablesByDay: Record<DayId, { note: string; items: { title: string; desc: string }[] }> = {
  "day-1": {
    note: "15–25 buyers per table.",
    items: [
      { title: "Detect", desc: "Radiology, breast screening and enterprise PACS/VNA AI" },
      { title: "Diagnose", desc: "Digital pathology and IVD lab economics" },
      { title: "Personalise", desc: "Genomics, liquid biopsy and companion diagnostics" },
      { title: "Reimburse and Buy", desc: "Payer coverage, HIE and enterprise AI procurement" },
    ],
  },
  "day-2": {
    note: "15–25 buyers per table.",
    items: [
      { title: "Ambient AI", desc: "Clinical copilots: rollout, adoption and cost per clinician" },
      { title: "Population health", desc: "Payer analytics and the evidence that changes coverage" },
      { title: "Virtual care", desc: "The digital front door and what patients actually use" },
      { title: "Procurement", desc: "Consolidating point solutions onto the EHR" },
    ],
  },
};

/* ── Doc 05: Five Pillars Data ──────────────────────────────── */
const pillarCards = [
  {
    name: "Pillar 01 · Detect",
    day: "Day 1",
    question: "Which imaging AI is validated on GCC data and worth buying?",
    scope:
      "Enterprise imaging IT, acute and neuro triage AI, radiology AI and teleradiology, AI orchestration, breast and lung screening, cardiac and MSK imaging, and point-of-care ultrasound.",
    onTheAgenda: "Day 1 keynote, panel, fireside and Roundtable 1",
    categories: [
      "1. Imaging systems and enterprise imaging IT",
      "2. Acute and neuro triage AI",
      "3. Radiology AI, teleradiology and reporting",
      "4. Radiology AI orchestration and marketplaces",
      "5. Cancer screening AI (breast, lung)",
      "6. Cardiac and quantitative imaging AI",
      "7. MSK imaging AI and point-of-care ultrasound",
    ],
  },
  {
    name: "Pillar 02 · Diagnose",
    day: "Day 1",
    question: "How do labs move to digital pathology and AI-assisted diagnostics at scale?",
    scope:
      "Whole-slide digital pathology and pathology AI, automated IVD lab economics, core lab, haematology, microbiology, AMR tracking and point-of-care diagnostics.",
    onTheAgenda: "Day 1 panel, lab economics case study and Roundtable 2",
    categories: [
      "8. Digital pathology and pathology AI",
      "9. Core lab, haematology, microbiology and point-of-care diagnostics",
    ],
  },
  {
    name: "Pillar 03 · Personalise",
    day: "Day 1",
    question: "How does genomic data become routine clinical decisions?",
    scope:
      "National genome programmes, pharmacogenomics, precision oncology, liquid biopsy and companion diagnostics.",
    onTheAgenda: "Day 1 precision oncology panel, genomes 1:2 session and Roundtable 3",
    categories: ["10. Genomics and precision medicine"],
  },
  {
    name: "Pillar 04 · Reimburse",
    day: "Day 1 and Day 2",
    question: "What does it take to get healthcare AI approved and paid for?",
    scope:
      "SaMD and IVD pathways, clinical AI governance, payer coverage, HTA, tariff codes and claims AI.",
    onTheAgenda:
      "Day 1 government keynote, governance fireside and bankability panel; Day 2 claims fireside; two roundtables",
    categories: [
      "11. Payer coverage, HTA and tariff systems",
      "12. Claims, revenue cycle and admin AI",
    ],
  },
  {
    name: "Pillar 05 · Deliver and Buy",
    day: "Day 2",
    question: "How do hospitals run AI across the care pathway, and who funds it?",
    scope:
      "Ambient documentation and clinical copilots, population health and predictive care, virtual care and the digital front door, mental health, workforce and rostering AI, enterprise procurement, sovereign cloud and cybersecurity.",
    onTheAgenda:
      "Most of Day 2: two keynotes, two 1:2 sessions, three panels, two case studies and three roundtables",
    categories: [
      "13. Ambient documentation, decision support and GenAI agents",
      "14. Population health, predictive and monitoring",
      "15. Virtual care, digital front door and patient engagement",
      "16. Mental health and digital therapeutics",
      "17. Nursing, workforce and rostering AI",
      "18. Systems integration, EHR and interoperability",
      "19. Sovereign cloud, data centres and AI compute",
      "20. Healthcare cybersecurity",
    ],
  },
];

/* ── Doc 06: Call for Speakers Data ─────────────────────────── */
const speakersByDay = [
  {
    day: "Day 1 · Diagnostics",
    roles: [
      "Radiology and imaging chiefs",
      "Pathology and lab directors",
      "Genomics and precision medicine heads",
      "Payers and regulators",
    ],
  },
  {
    day: "Day 2 · Care delivery",
    roles: [
      "Hospital C-suite and CNOs",
      "CIOs, CMIOs and data leaders",
      "Digital health and virtual care heads",
      "Procurement leads and investors",
    ],
  },
];

const waysToSpeak = [
  {
    title: "Buyer-led panels",
    desc: "Three 40-minute panels a day, three to four buyers and a moderator.",
  },
  {
    title: "Keynotes and firesides",
    desc: "15 minutes on approval, governance, genomics, integrated care or clinical safety.",
  },
  {
    title: "Case studies",
    desc: "15 minutes, co-presented with a buyer, showing results from a live deployment.",
  },
  {
    title: "1:2 sessions",
    desc: "20 minutes, a buyer and a solution provider on stage together.",
  },
  {
    title: "Roundtable host",
    desc: "Help lead one of eight closed-door roundtables of 15–25 buyers.",
  },
];

const editorialChecklist = [
  "The problem",
  "Regulatory status",
  "Deployment status",
  "The supplier’s role",
  "Controls applied",
  "The measurable result",
];

const speakerSteps = [
  {
    step: "1 · Apply",
    desc: "Topic, day, format and evidence.",
  },
  {
    step: "2 · Review",
    desc: "Checked against the pillars and the editorial rule.",
  },
  {
    step: "3 · Confirm",
    desc: "Shortlisted speakers announced in rounds.",
  },
];

const eyebrowDark =
  "inline-flex items-center px-3.5 py-1.5 rounded-[4px] border border-[#009EAD]/45 bg-[#002A4A]/90 text-[#33B1BD] font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] mb-4";

/* ── 02 · Agenda Overview Page ──────────────────────────────── */
export function AgendaPage() {
  return (
    <main className="page-agenda relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" subNavItems={agendaSubNav} activeSubNavItem="Overview" />

      {/* Hero */}
      <section
        className="relative min-h-[560px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[76px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[460px] max-sm:px-[16px] max-sm:pb-[56px]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.65) 52%, rgba(8, 18, 30, 0.25) 100%), url("/dubai/healthcare/images/agenda/Agenda-hero.webp")',
        }}
      >
        <div className="relative z-10 w-full max-w-[880px]">
          <span className={eyebrowDark}>Agenda · 2–3 June 2027</span>
          <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
            Two days. Two rooms. Three decisions.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            The two days are built for two different rooms. Day 1 is the diagnostics day: regulatory approval, imaging AI validated on GCC data, digital pathology and lab economics, precision medicine, and the payer evidence that makes diagnostic AI bankable. Day 2 is care delivery and clinical operations: ambient documentation, population health, claims and revenue cycle, virtual care, mental health, workforce and enterprise procurement.
          </p>
          <div className="flex flex-wrap gap-3.5 mt-8">
            <a href="/dubai/healthcare/agenda/agenda/#day-1" className="bb-btn-primary">
              Day 1 Agenda <span className="bb-btn-arrow">→</span>
            </a>
            <a href="/dubai/healthcare/agenda/agenda/#day-2" className="bb-btn-outline-dark">
              Day 2 Agenda <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* How the two days divide */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[820px] mb-10">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              How the two days divide
            </span>
            <h2 className="m-0 font-bold text-[#08121E] leading-[1.08] tracking-[-0.02em] text-[clamp(28px,3.8vw,46px)]">
              {dayComparison.heading}
            </h2>
            <p className="mt-4 mb-0 text-[#334A63] text-[17px] leading-[1.65]">{dayComparison.intro}</p>
          </div>

          <div className="overflow-x-auto rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <table className="w-full border-collapse text-left min-w-[760px]">
              <thead>
                <tr className="border-b border-[#0069B8]/22 bg-[#08121E]">
                  <th className="p-5 w-[18%]" />
                  {dayComparison.columns.map((col) => (
                    <th
                      key={col}
                      className="p-5 font-sans text-[12px] uppercase tracking-[0.12em] text-[#33B1BD] w-[41%]"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dayComparison.rows.map((row) => (
                  <tr key={row.label} className="border-b border-[#0069B8]/15 last:border-b-0">
                    <th scope="row" className="p-5 align-top font-bold text-[#08121E] text-[14.5px]">
                      {row.label}
                    </th>
                    <td className="p-5 align-top text-[#334A63] text-[14.5px] leading-[1.6]">{row.day1}</td>
                    <td className="p-5 align-top text-[#334A63] text-[14.5px] leading-[1.6]">{row.day2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The daily rhythm */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[820px] mb-10">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              The daily rhythm
            </span>
            <h2 className="m-0 text-white font-bold leading-[1.08] tracking-[-0.02em] text-[clamp(28px,3.8vw,46px)]">
              The same grid, both days.
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {dailyRhythm.map((slot) => (
              <article
                key={slot.time}
                className="p-6 rounded-[8px] border border-[#0069B8]/40 bg-[#002A4A]/50"
              >
                <strong className="block text-[#F15928] font-mono font-bold text-[22px] leading-none tabular-nums mb-3">
                  {slot.time}
                </strong>
                <p className="m-0 text-[#CCE1F1] text-[15px] leading-[1.55]">{slot.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Formats (merged 6-card section) */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              Formats
            </span>
            <h2 className="m-0 text-[#08121E] font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Formats built for buyers, not pitches.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {formatCards.map((card) => (
              <article
                key={card.title}
                className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]"
              >
                <strong className="block text-[#F15928] font-bold text-[36px] leading-none tabular-nums mb-2">
                  {card.num}
                </strong>
                <h3 className="m-0 mb-2.5 text-[#08121E] font-bold text-[19px] leading-snug">
                  {card.title}
                </h3>
                <p className="m-0 text-[#334A63] text-[14.5px] leading-[1.6]">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The editorial rule */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="p-9 sm:p-11 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.25)] relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                The editorial rule
              </span>
              <h2 className="m-0 mb-3 text-white font-bold text-[clamp(26px,3.4vw,38px)] leading-[1.12]">
                Evidence, not hype.
              </h2>
              <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">{editorialRuleText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The three decisions */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[780px] mb-10">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              The three decisions
            </span>
          </div>
          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
            {threeDecisions.map((d) => (
              <article
                key={d.title}
                className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]"
              >
                <h3 className="m-0 mb-3 text-[#08121E] font-bold text-[26px] leading-snug">{d.title}</h3>
                <p className="m-0 mb-5 text-[#334A63] text-[16px] leading-[1.6]">{d.question}</p>
                <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#0069B8] mb-1.5">
                  In the room
                </span>
                <p className="m-0 text-[#334A63] text-[14.5px] leading-[1.6]">{d.room}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What the summit is not */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              What the summit is not
            </span>
            <h2 className="m-0 text-white font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Clinical decisions, not an equipment hall.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {summitIsNotCards.map((card) => (
              <article
                key={card.title}
                className="p-7 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50"
              >
                <h3 className="m-0 mb-2.5 text-white font-bold text-[18.5px] leading-snug">
                  {card.title}
                </h3>
                <p className="m-0 text-[#CCE1F1] text-[14.5px] leading-[1.6]">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Co-located event */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <span className="inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              Co-located event
            </span>
            <p className="m-0 mb-3 text-[#334A63] text-[16px] leading-[1.65]">
              World AI Show – Sovereign AI &amp; Cloud runs in a separate hall at the same venue, on the same dates, with its own agenda.
            </p>
            {/* TODO: co-located event link to be confirmed (doc 02) */}
            <span className="font-bold text-[#08121E] text-[15px]">World AI Show – Sovereign AI &amp; Cloud</span>
          </div>
        </div>
      </section>

      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}

/* ── 03 · Why Dubai, Why June 2027 ──────────────────────────── */
export function AgendaVision() {
  return (
    <>
      <section
        className="relative min-h-[540px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[76px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[440px] max-sm:px-[16px] max-sm:pb-[56px]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.65) 52%, rgba(8, 18, 30, 0.25) 100%), url("/dubai/healthcare/images/agenda/the-2030-vision-hero.webp")',
        }}
      >
        <div className="relative z-10 w-full max-w-[900px]">
          <span className={eyebrowDark}>Why Dubai, Why June 2027</span>
          <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
            The UAE has moved past pilots. June is when budgets move.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            The UAE has moved past isolated pilots to regulating, validating and deploying healthcare AI at national scale. Health data is connected across the emirates, clinical AI regulation has matured, and value-based insurance is pushing payers toward evidence. Dubai is where regional networks and payers sign enterprise contracts.
          </p>
        </div>
      </section>

      {/* Why June Highlighted Panel */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="p-9 sm:p-11 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)] relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                Why June
              </span>
              <h2 className="m-0 mb-3 text-white font-bold text-[clamp(26px,3.4vw,38px)] leading-[1.12]">
                Timed for H2 procurement.
              </h2>
              <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">
                June 2027 sits at the close of Q2, when early-year announcements turn into concrete H2 procurement decisions, and far enough from the January trade-show cycle that budgets have been re-set rather than spent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Market Catalysts */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              Five market catalysts
            </span>
            <h2 className="m-0 text-[#08121E] font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              What is driving 2027 decisions.
            </h2>
          </div>

          <div className="grid grid-cols-6 gap-6 max-md:grid-cols-1">
            {marketCatalysts.map((item, idx) => (
              <article
                key={item.title}
                className={`p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] ${
                  idx < 3 ? "col-span-2" : "col-span-3"
                } max-md:col-span-1`}
              >
                <h3 className="m-0 mb-3 text-[#08121E] font-bold text-[20px] leading-snug">{item.title}</h3>
                <p className="m-0 text-[#334A63] text-[15.5px] leading-[1.65]">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Benchmarks (6 big-number cards, plain-text sources) */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="max-w-[780px] mb-10">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              Verified benchmarks
            </span>
            <h2 className="m-0 text-white font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Verified benchmarks.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {verifiedBenchmarkCards.map((card) => (
              <article
                key={card.number}
                className="flex flex-col justify-between p-7 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50"
              >
                <div>
                  <strong className="block text-[#F15928] font-bold text-[clamp(28px,2.8vw,38px)] leading-[1.1] tabular-nums mb-3">
                    {card.number}
                  </strong>
                  <p className="m-0 text-[#CCE1F1] text-[15px] leading-[1.6]">{card.meaning}</p>
                </div>
                <p className="mt-5 pt-4 mb-0 border-t border-[#0069B8]/30 text-[#F7F9FC]/65 text-[12.5px] leading-snug">
                  {card.source}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The gap the summit closes */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="p-10 max-sm:p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)]">
            <h2 className="m-0 mb-4 text-[#08121E] font-bold text-[clamp(26px,3.6vw,40px)] leading-[1.1]">
              Approval is the starting line, not the finish.
            </h2>
            <p className="m-0 mb-7 text-[#334A63] text-[16.5px] leading-[1.65] max-w-[920px]">
              Healthcare AI is live in the UAE, but federal product registration is only the starting line. Algorithms validated abroad still stall against local clinical validation, emirate AI governance, payer evidence and enterprise procurement. Day 1 settles approval and payment for diagnostics. Day 2 settles deployment across care delivery.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a href="/dubai/healthcare/agenda/agenda/#day-1" className="bb-btn-primary">
                Day 1 Agenda <span className="bb-btn-arrow">→</span>
              </a>
              <a href="/dubai/healthcare/agenda/agenda/#day-2" className="bb-btn-primary">
                Day 2 Agenda <span className="bb-btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <StandardClosingBand />
    </>
  );
}

/* ── 04 · Two-day Timed Agenda ──────────────────────────────── */
export function AgendaLiveTimeline() {
  const [activeDay, setActiveDay] = useState<DayId>("day-1");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPillar, setSelectedPillar] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Deep links (#day-1 / #day-2) select the matching tab, including on hash change.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "day-1" || hash === "day-2") setActiveDay(hash);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectDay = (id: DayId) => {
    setActiveDay(id);
    if (typeof window !== "undefined" && window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  };

  const day = dayTabs.find((d) => d.id === activeDay) ?? dayTabs[0];
  const roundtables = roundtablesByDay[activeDay];

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return agendaByDay[activeDay].filter((s) => {
      const matchType = selectedType === "All" || s.type === selectedType;
      const matchPillar = selectedPillar === "All" || s.pillars.includes(selectedPillar);
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.format.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q) ||
        s.pillarLabel.toLowerCase().includes(q);
      return matchType && matchPillar && matchSearch;
    });
  }, [activeDay, selectedType, selectedPillar, searchQuery]);

  return (
    <>
      <section
        className="relative min-h-[500px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[72px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[420px] max-sm:px-[16px] max-sm:pb-[52px]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.65) 52%, rgba(8, 18, 30, 0.25) 100%), url("/dubai/healthcare/images/agenda/Agenda-hero.webp")',
        }}
      >
        <div className="relative z-10 w-full max-w-[880px]">
          <span className={eyebrowDark}>Agenda</span>
          <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
            Two days of decisions.
          </h1>
          <p className="mt-4 mb-2 text-white font-mono text-[15px] font-bold tracking-[0.8px]">
            Wed 2 – Thu 3 June 2027 · Dubai · 08:30 – 17:15
          </p>
          <p className="m-0 text-[#CCE1F1] text-[15px] leading-[1.6]">
            Speakers announced in rounds. Agenda subject to change.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          {/* Day tabs */}
          <div role="tablist" aria-label="Agenda days" className="grid grid-cols-2 gap-4 mb-8 max-md:grid-cols-1">
            {dayTabs.map((tab) => {
              const active = tab.id === activeDay;
              return (
                <button
                  key={tab.id}
                  id={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="agenda-day-panel"
                  onClick={() => selectDay(tab.id)}
                  className={`scroll-mt-[150px] p-5 rounded-[8px] border text-left font-bold text-[16px] leading-snug transition-all cursor-pointer ${
                    active
                      ? "bg-[#08121E] text-white border-[#F15928] shadow-[0_12px_32px_rgba(8,18,30,0.18)]"
                      : "bg-white text-[#334A63] border-[#CCE1F1] hover:border-[#0069B8] hover:text-[#0069B8]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Filter Panel */}
          <div className="p-6 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] mb-8 space-y-5">
            <div>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sessions…"
                aria-label="Search sessions"
                className="w-full h-[48px] px-4 rounded-[12px] border border-[#CCE1F1] bg-[#F7F9FC] text-[#08121E] text-[15px] placeholder-[#475D75] focus:outline-none focus:border-[#0069B8]"
              />
            </div>

            <div>
              <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#475D75] mb-2">
                Format
              </span>
              <div className="flex flex-wrap gap-2">
                {sessionTypes.map((type) => {
                  const active = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`px-3.5 py-2 rounded-[4px] text-[13px] font-bold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#F15928] text-white border-[#F15928]"
                          : "bg-[#F7F9FC] text-[#334A63] border-[#CCE1F1] hover:border-[#0069B8] hover:text-[#0069B8]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#475D75] mb-2">
                Pillar
              </span>
              <div className="flex flex-wrap gap-2">
                {pillarFilters.map((pillar) => {
                  const active = selectedPillar === pillar;
                  return (
                    <button
                      key={pillar}
                      type="button"
                      onClick={() => setSelectedPillar(pillar)}
                      className={`px-3.5 py-2 rounded-[4px] text-[13px] font-bold border transition-all cursor-pointer ${
                        active
                          ? "bg-[#0069B8] text-white border-[#0069B8]"
                          : "bg-[#F7F9FC] text-[#334A63] border-[#CCE1F1] hover:border-[#009EAD] hover:text-[#0069B8]"
                      }`}
                    >
                      {pillar}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div id="agenda-day-panel" role="tabpanel" aria-labelledby={day.id}>
            {/* Day intro */}
            <div className="mb-8 max-w-[860px]">
              <h2 className="m-0 text-[#08121E] font-bold text-[clamp(26px,3.4vw,38px)] leading-[1.1]">
                {day.heading}
              </h2>
              <p className="mt-3 mb-0 text-[#334A63] text-[16.5px] leading-[1.65]">{day.intro}</p>
            </div>

            {/* Session Cards */}
            {filteredSessions.length === 0 ? (
              <div className="p-12 text-center rounded-[10px] border border-[#CCE1F1] bg-white">
                <p className="m-0 text-[#475D75] text-[16px] font-semibold">No sessions match your filters.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSessions.map((session) => (
                  <article
                    key={`${activeDay}-${session.time}-${session.title}`}
                    className="grid grid-cols-[165px_1fr] gap-6 p-6 rounded-[8px] border border-[#CCE1F1] bg-white shadow-[0_8px_24px_rgba(8,18,30,0.05)] hover:border-[#0069B8] transition-colors max-md:grid-cols-1 max-md:gap-3"
                  >
                    <div>
                      <span className="inline-block font-mono text-[14px] font-bold text-[#F15928] tabular-nums">
                        {session.time}
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[#08121E] text-white font-sans text-[10.5px] font-bold uppercase tracking-[0.12em]">
                          {session.format}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="m-0 text-[#08121E] font-bold text-[19px] leading-snug">
                        {session.title}
                      </h3>
                      <span className="inline-block px-3 py-1 rounded-[4px] bg-[#F7F9FC] border border-[#CCE1F1] text-[#0069B8] font-mono text-[11px] font-bold shrink-0">
                        {session.pillarLabel}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Closed-Door Roundtables (16:15 – 17:15) */}
            <div className="mt-16 pt-14 border-t border-[#0069B8]/20">
              <div className="mb-8">
                <h2 className="m-0 text-[#08121E] font-bold text-[clamp(28px,3.6vw,40px)] leading-[1.1]">
                  {day.id === "day-1" ? "Day 1" : "Day 2"} closed-door roundtables (16:15 – 17:15)
                </h2>
                <p className="mt-2.5 mb-0 text-[#475D75] text-[15.5px]">{roundtables.note}</p>
              </div>

              <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
                {roundtables.items.map((rt) => (
                  <article
                    key={rt.title}
                    className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_30px_rgba(8,18,30,0.06)]"
                  >
                    <h3 className="m-0 mb-2.5 text-[#0069B8] font-bold text-[19px] leading-snug">
                      {rt.title}
                    </h3>
                    <p className="m-0 text-[#334A63] text-[15px] leading-[1.6]">{rt.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <StandardClosingBand />
    </>
  );
}

/* ── 05 · Five Pillars Page ─────────────────────────────────── */
export function AgendaThemes() {
  return (
    <>
      <section
        className="relative min-h-[500px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[72px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[420px] max-sm:px-[16px] max-sm:pb-[52px]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.62) 52%, rgba(8, 18, 30, 0.22) 100%), url("/dubai/healthcare/images/agenda/Themes-hero.webp")',
        }}
      >
        <div className="relative z-10 w-full max-w-[860px]">
          <span className={eyebrowDark}>The programme</span>
          <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
            Five pillars across two days.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            Diagnostics owns Day 1: Detect, Diagnose and Personalise, with the payer evidence that makes diagnostic AI bankable. Care delivery owns Day 2, where the larger operational budgets sit: documentation, population health, claims, virtual care and workforce.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] border-t border-[#CCE1F1]">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-6 gap-5 items-stretch max-lg:grid-cols-2 max-sm:grid-cols-1">
            {pillarCards.map((p, idx) => (
              <article
                key={p.name}
                className={`flex h-full flex-col p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] text-left ${
                  idx < 3 ? "col-span-2" : "col-span-3"
                } max-lg:col-span-1`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-[4px] border border-[#CCE1F1] bg-[#F7F9FC] text-[#0069B8] font-sans text-[12px] font-bold uppercase tracking-[0.12em]">
                    {p.name}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-[4px] bg-[#08121E] text-[#33B1BD] font-sans text-[11px] font-bold uppercase tracking-[0.12em]">
                    {p.day}
                  </span>
                </div>

                <h2 className="m-0 mb-3 font-bold text-[20px] leading-[1.3] text-[#08121E]">
                  {p.question}
                </h2>

                <div className="mt-3 pt-4 border-t border-[#0069B8]/15 space-y-4">
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#0069B8] font-bold mb-1">
                      Scope
                    </span>
                    <p className="m-0 text-[#334A63] text-[14.5px] leading-[1.6]">{p.scope}</p>
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#33B1BD] font-bold mb-1">
                      On the agenda
                    </span>
                    <p className="m-0 text-[#334A63] text-[14px] leading-[1.55]">{p.onTheAgenda}</p>
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#F15928] font-bold mb-1.5">
                      Solution categories
                    </span>
                    <ul className="m-0 p-0 list-none space-y-1 text-[#334A63] text-[14px] leading-[1.55]">
                      {p.categories.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Across all pillars */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <div className="p-9 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[680px]">
              <span className="inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                Across all pillars
              </span>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-[1.6]">
                Also welcome: Distributors and channel partners, consultancies, start-ups, academia and investors.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="/dubai/healthcare/agenda/agenda/" className="bb-btn-primary">
                View the Agenda <span className="bb-btn-arrow">→</span>
              </a>
              <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-outline-dark">
                Enquire for Sponsorship <span className="bb-btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <StandardClosingBand />
    </>
  );
}

/* ── 06 · Call for Speakers Page ────────────────────────────── */
export function AgendaCallForSpeakers() {
  return (
    <>
      <section
        className="relative min-h-[520px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[72px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[440px] max-sm:px-[16px] max-sm:pb-[52px]"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.65) 52%, rgba(8, 18, 30, 0.25) 100%), url("/dubai/healthcare/images/agenda/Call-for-speakers-hero.webp")',
        }}
      >
        <div className="relative z-10 w-full max-w-[880px]">
          <span className={eyebrowDark}>Call for speakers</span>
          <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
            Speak where healthcare AI gets approved, reimbursed and bought.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            We are building a faculty of 60+ speakers and hosted VIPs across two days. If you run AI on live patients, slides, genomes, claims or rosters, and can show what it took to get it validated, paid for and working, we want you on stage.
          </p>
          <div className="mt-8">
            <a href="/dubai/healthcare/speaker-enquiry/" className="bb-btn-primary">
              Apply to Speak <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto space-y-16">
          {/* Who we are looking for */}
          <div>
            <h2 className="m-0 mb-8 text-[#08121E] font-bold text-[clamp(28px,3.8vw,42px)] leading-[1.1]">
              Who we are looking for
            </h2>
            <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
              {speakersByDay.map((col) => (
                <div
                  key={col.day}
                  className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_30px_rgba(8,18,30,0.06)]"
                >
                  <h3 className="m-0 mb-4 text-[#0069B8] font-bold text-[20px] leading-snug">{col.day}</h3>
                  <ul className="m-0 p-0 list-none space-y-2.5">
                    {col.roles.map((role) => (
                      <li key={role} className="text-[#08121E] font-bold text-[15px] leading-snug">
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Ways to speak */}
          <div>
            <h2 className="m-0 mb-8 text-[#08121E] font-bold text-[clamp(28px,3.8vw,42px)] leading-[1.1]">
              Ways to speak
            </h2>
            <div className="grid grid-cols-6 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
              {waysToSpeak.map((item, idx) => (
                <article
                  key={item.title}
                  className={`p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_30px_rgba(8,18,30,0.06)] ${
                    idx < 3 ? "col-span-2" : "col-span-3"
                  } max-lg:col-span-1`}
                >
                  <h3 className="m-0 mb-2.5 text-[#08121E] font-bold text-[20px]">{item.title}</h3>
                  <p className="m-0 text-[#334A63] text-[15px] leading-[1.6]">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>

          {/* What every session must show */}
          <div className="p-9 max-sm:p-6 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 text-white relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <h2 className="m-0 mb-5 text-white font-bold text-[clamp(24px,3.2vw,34px)] leading-[1.12]">
                What every session must show
              </h2>
              <ul className="m-0 mb-5 pl-0 list-none grid grid-cols-2 gap-x-6 gap-y-2.5 max-sm:grid-cols-1">
                {editorialChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[#CCE1F1] text-[15.5px] leading-[1.6]">
                    <span className="text-[#F15928] font-bold mt-0.5">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-white font-semibold text-[15.5px] leading-[1.6]">
                A pilot is called a pilot. A CE mark is not a UAE authorisation.
              </p>
            </div>
          </div>

          {/* Solution providers note box */}
          <div className="p-9 max-sm:p-6 rounded-[10px] border border-[#009EAD]/45 bg-[#08121E] text-white flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[700px]">
              <h3 className="m-0 mb-2 text-white font-bold text-[24px]">Solution providers</h3>
              <p className="m-0 text-[#CCE1F1] text-[15.5px] leading-[1.65]">
                Panels are buyer-led, with at most one sponsor seat. Solution providers take the stage through sponsorship, with a keynote, case study, fireside, 1:2 session or panel role, always built around a named buyer or real deployment. Government stage time is never sold.
              </p>
            </div>
            <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-primary shrink-0">
              Enquire for Sponsorship <span className="bb-btn-arrow">→</span>
            </a>
          </div>

          {/* How it works */}
          <div>
            <h2 className="m-0 mb-8 text-[#08121E] font-bold text-[clamp(28px,3.8vw,42px)] leading-[1.1]">
              How it works
            </h2>
            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1 mb-9">
              {speakerSteps.map((s) => (
                <div
                  key={s.step}
                  className="p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)]"
                >
                  <span className="inline-block font-sans text-[13px] font-bold uppercase tracking-[0.12em] text-[#F15928] mb-2">
                    {s.step}
                  </span>
                  <p className="m-0 text-[#334A63] text-[15.5px] leading-[1.6]">{s.desc}</p>
                </div>
              ))}
            </div>
            <a href="/dubai/healthcare/speaker-enquiry/" className="bb-btn-primary">
              Apply to Speak <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <StandardClosingBand />
    </>
  );
}
