"use client";

import { useState, useMemo, useEffect } from "react";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import { SpeakersSection } from "../components/sections/SpeakersSection";
import { StandardClosingBand } from "../components/sections/CTASection";
import { agendaSubNav } from "./subNav";

/* ── Doc 02: Overview Data ──────────────────────────────────── */
const dayComparison = {
  heading: "Split by buyer, not by topic.",
  intro:
    "A hospital group can send its radiology and pathology leadership on Day 1 and its operations, nursing and finance leadership on Day 2.",
  columns: ["Day 1 · Wednesday 2 June", "Day 2 · Thursday 3 June"],
  rows: [
    {
      label: "Theme",
      day1: "Diagnostics: approval, imaging, pathology and precision medicine",
      day2: "Care delivery and clinical operations",
    },
    {
      label: "Who is in the room",
      day1: "Chiefs of radiology and pathology, lab directors, genomics heads, regulators, payers",
      day2: "COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers, procurement",
    },
    {
      label: "What a session answers",
      day1: "Is it approved, is it validated here, will it be paid for?",
      day2: "Does it work in the workflow, what did it change, what does it cost to run?",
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
  { time: "08:30", text: "Registration and a closed-door VIP breakfast" },
  {
    time: "09:30",
    text: "Government keynote, then a keynote, a 1:2 buyer/seller session and the morning panel",
  },
  { time: "11:05", text: "Coffee, live demos and hosted introductions at the stands" },
  { time: "11:45", text: "Two fireside chats, the noon panel, a case study and a 1:2 session" },
  { time: "13:30", text: "Networking lunch with hosted introductions" },
  { time: "14:30", text: "Keynote, case study and the post-lunch panel" },
  { time: "15:40", text: "Innovation Showcase: five 5-minute pitches" },
  { time: "16:15", text: "Four parallel closed-door roundtables, closing at 17:15" },
];

const programmeTiles = [
  { num: "6", title: "buyer-led panels", desc: "three a day, 40 minutes each" },
  {
    num: "10",
    title: "keynotes and fireside chats",
    desc: "including a government keynote each morning",
  },
  {
    num: "8",
    title: "case studies and 1:2 buyer/seller sessions",
    desc: "each built around a named buyer",
  },
  { num: "8", title: "closed-door roundtables", desc: "four a day, 15–25 buyers each" },
  {
    num: "2",
    title: "closed-door VIP breakfasts",
    desc: "one each morning, by invitation",
  },
  {
    num: "10",
    title: "showcase pitches",
    desc: "five 5-minute pitches each afternoon",
  },
];

const formatCards = [
  {
    title: "Buyer-led panels",
    desc: "Three 40-minute panels a day, with three to four buyers and a moderator. At most one sponsor seat; no panel ever has a sponsor majority.",
  },
  {
    title: "Keynotes and fireside chats",
    desc: "15-minute keynotes and 1:1 firesides. Each day opens with a government keynote; government and regulator stage time is never sold.",
  },
  {
    title: "Case studies",
    desc: "15-minute case studies, each co-presented with a hospital, lab or payer buyer and built on a real deployment.",
  },
  {
    title: "1:2 buyer/seller sessions",
    desc: "20-minute sessions where a buyer and a solution provider take the stage together, including the launch of the GCC Diagnostic AI Buyer Readiness Report 2027.",
  },
  {
    title: "Closed-door roundtables",
    desc: "Four parallel roundtables each afternoon, 15–25 buyers each, producing practical deployment guidance.",
  },
  {
    title: "Innovation Showcase",
    desc: "Five 5-minute elevator pitches to the full room each afternoon.",
  },
];

const editorialRuleText =
  "Every clinical session must state the clinical or operational problem, the regulatory status, the deployment status, the supplier's actual role, the controls applied and the measurable result. A pilot is called a pilot. A CE mark is not a UAE authorisation. An accuracy figure from a published trial is not a local validation result.";

const threeDecisions = [
  {
    title: "Approve",
    question:
      "Which AI tools regulators clear for use, and what do international reliance and local GCC validation require from vendors and hospitals?",
    room: "Federal and emirate regulators, medical device and IVD registration leads, hospital chief quality and safety officers",
  },
  {
    title: "Reimburse",
    question:
      "What will payers cover, and on what clinical, health technology assessment and economic evidence?",
    room: "Payer CMOs, heads of claims and medical management, utilisation management, actuarial and health insurance policy leads",
  },
  {
    title: "Buy and deploy",
    question:
      "How do hospital groups and reference labs fund, standardise and run AI across the care pathway, beyond single-disease pilots?",
    room: "Hospital group CEOs, COOs, CMOs, CFOs and CNOs, chiefs of radiology and pathology, lab directors, CIOs, procurement and biomedical heads",
  },
];

const summitIsNotCards = [
  {
    title: "Not a generic medical equipment trade show",
    desc: "No hospital furniture, surgical disposables or general medical supplies. Coverage is diagnostic and clinical AI software, enterprise imaging IT, digital pathology, genomics, and hospital operational and administrative intelligence.",
  },
  {
    title: "Not a consumer health or wellness expo",
    desc: "Fitness trackers, lifestyle apps and direct-to-consumer gadgets are excluded. The summit serves institutional hospital groups, reference laboratories, payers and health authorities.",
  },
  {
    title: "Not an academic symposium",
    desc: "The agenda does not debate distant hypotheses. Every session centres on validated tools, real clinical turnaround, lab and operational economics, and bankable reimbursement models.",
  },
  {
    title: "Not an unvetted vendor pitch floor",
    desc: "Panels are buyer-led, case studies are co-presented with a hospital, lab or payer buyer, and showcase pitches are strictly structured.",
  },
  {
    title: "Not a volume-driven exhibition",
    desc: "Delegate qualification is rigorously enforced to protect the buyer ratio, and every sponsor is matched to named buyers in advance.",
  },
];

/* ── Doc 03: Why Dubai, Why June Data ───────────────────────── */
const marketCatalysts = [
  {
    title: "SaMD authorisation & local validation pathways",
    desc: "Maturation of federal clearance routes for software as a medical device, balancing international reliance with local GCC clinical validation.",
  },
  {
    title: "Value-based insurance & payer reimbursement",
    desc: "Enforcement of clinical AI governance and value-based insurance models, pushing payers and providers to establish HTA evidence and tariff pathways.",
  },
  {
    title: "Multi-hospital network standardisation",
    desc: "Consolidation across the major UAE delivery networks, driving a shift away from single-disease point-solution fatigue toward enterprise platforms.",
  },
  {
    title: "National genomics & precision oncology rollouts",
    desc: "Integration of population-scale genomic data and pharmacogenomics into routine clinical workflows and health exchanges.",
  },
  {
    title: "Care-delivery pressure",
    desc: "Clinician documentation burden, workforce shortages and claims leakage are now board-level operational problems, which is what gives Day 2 its buyers.",
  },
];

const verifiedBenchmarkRows = [
  {
    indicator: "GCC healthcare spending & AI growth",
    benchmark:
      "GCC healthcare spending is projected to reach USD 135 billion by 2027, with the MENA healthcare AI market expanding at a 43% CAGR driven by national digital health and diagnostic modernisation programmes.",
    source: "Frost & Sullivan / MENA Healthcare AI Market Analysis",
  },
  {
    indicator: "Diagnostic imaging triage (Detect)",
    benchmark:
      "Real-world deployment of AI stroke imaging triage across 107 hospitals doubled patient access to time-critical thrombectomy treatment and significantly reduced inter-hospital transfer delays.",
    source: "The Lancet Digital Health",
  },
  {
    indicator: "Digital pathology & IVD efficiency (Diagnose)",
    benchmark:
      "AI-assisted digital pathology workflows reduce diagnostic review turnaround times by 27% to 41% and cut ancillary immunohistochemistry stain usage by up to 40%.",
    source: "Journal of Pathology Informatics / clinical pathology studies",
  },
  {
    indicator: "Population genomics & pharmacogenomics (Personalise)",
    benchmark:
      "Over 160,000 pharmacogenomic reports from the national genome programme are live in the Abu Dhabi clinical network, guiding personalised prescribing across 180+ medications.",
    source: "Department of Health – Abu Dhabi / Malaffi",
  },
  {
    indicator: "Federal SaMD & clinical AI governance (Reimburse)",
    benchmark:
      "Federal marketing authorisation governs SaMD and IVD market entry, while emirate four-tier AI standards and clinical AI policies govern hospital risk compliance and value-based reimbursement.",
    source: "Emirates Drug Establishment / DoH / DHA",
  },
  {
    indicator: "Clinician administrative burden (Deliver and Buy)",
    benchmark:
      "Physicians spend over 50% of their working week on indirect clinical tasks, EHR documentation and administrative paperwork rather than direct patient care, accelerating hospital adoption of ambient clinical AI.",
    source: "American Medical Association Organizational Biopsy",
  },
  {
    indicator: "Health data sovereignty & HIEs",
    benchmark:
      "UAE Federal Law No. 2 of 2019 mandates local in-country hosting for patient health data, connecting providers across the Dubai, Abu Dhabi and federal health information exchanges.",
    source: "UAE Ministry of Health and Prevention",
  },
];

/* ── Doc 04: Two-day Agenda ─────────────────────────────────── */
type DayId = "day-1" | "day-2";

const dayTabs: {
  id: DayId;
  label: string;
  heading: string;
  dayLine: string;
  intro: string;
}[] = [
  {
    id: "day-1",
    label: "Day 1 · Wednesday 2 June · Diagnostics: approval, imaging, pathology and precision medicine",
    heading: "Day 1 · Wednesday 2 June 2027",
    dayLine: "Diagnostics: approval, imaging, pathology and precision medicine",
    intro:
      "For chiefs of radiology and pathology, lab directors, genomics heads, regulators and payers. Every session answers: is it approved, is it validated here, will it be paid for?",
  },
  {
    id: "day-2",
    label: "Day 2 · Thursday 3 June · Care delivery and clinical operations",
    heading: "Day 2 · Thursday 3 June 2027",
    dayLine: "Care delivery and clinical operations",
    intro:
      "For COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers and procurement. Every session answers: does it work in the workflow, what did it change, what does it cost to run?",
  },
];

const sessionTypes = [
  "All sessions",
  "Keynote",
  "Fireside",
  "Panel",
  "Case study",
  "1:2 buyer/seller",
  "Roundtable",
  "Showcase",
  "Networking",
];

const pillarFilters = [
  "All pillars",
  "01 Detect",
  "02 Diagnose",
  "03 Personalise",
  "04 Reimburse",
  "05 Deliver and Buy",
];

const allPillars = ["01 Detect", "02 Diagnose", "03 Personalise", "04 Reimburse", "05 Deliver and Buy"];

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
      time: "08:30 – 09:30",
      format: "Registration & VIP breakfast",
      type: "Networking",
      title: "Registration and closed-door VIP breakfast (by invitation)",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "09:30 – 09:50",
      format: "Welcome & government keynote",
      type: "Keynote",
      title: "A trusted UAE pathway for AI diagnostics: from discovery to diagnosis",
      pillarLabel: "04 Reimburse",
      pillars: ["04 Reimburse"],
    },
    {
      time: "09:50 – 10:05",
      format: "Keynote",
      type: "Keynote",
      title: "Diagnostics at population scale: from pilot to screening programme",
      pillarLabel: "01 Detect",
      pillars: ["01 Detect"],
    },
    {
      time: "10:05 – 10:25",
      format: "1:2 buyer/seller · report launch",
      type: "1:2 buyer/seller",
      title: "GCC Diagnostic AI Buyer Readiness Report 2027",
      pillarLabel: "All Day 1 pillars",
      pillars: ["01 Detect", "02 Diagnose", "03 Personalise", "04 Reimburse"],
    },
    {
      time: "10:25 – 11:05",
      format: "Panel 1",
      type: "Panel",
      title: "Beyond single-disease tools: enterprise imaging and pathology AI across hospital networks",
      pillarLabel: "01 Detect · 02 Diagnose",
      pillars: ["01 Detect", "02 Diagnose"],
    },
    {
      time: "11:05 – 11:45",
      format: "Networking",
      type: "Networking",
      title: "Coffee, live demos and hosted introductions at the stands",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "11:45 – 12:00",
      format: "Fireside (1:1)",
      type: "Fireside",
      title: "Detect: imaging AI validated on GCC data",
      pillarLabel: "01 Detect",
      pillars: ["01 Detect"],
    },
    {
      time: "12:00 – 12:15",
      format: "Fireside (1:1)",
      type: "Fireside",
      title: "Beyond the pilot: clinical AI governance and value-based AI",
      pillarLabel: "04 Reimburse",
      pillars: ["04 Reimburse"],
    },
    {
      time: "12:15 – 12:55",
      format: "Panel 2",
      type: "Panel",
      title: "The business of precision oncology and companion diagnostics",
      pillarLabel: "03 Personalise",
      pillars: ["03 Personalise"],
    },
    {
      time: "12:55 – 13:10",
      format: "Case study",
      type: "Case study",
      title: "Lab economics: digital pathology and IVD in production",
      pillarLabel: "02 Diagnose",
      pillars: ["02 Diagnose"],
    },
    {
      time: "13:10 – 13:30",
      format: "1:2 buyer/seller",
      type: "1:2 buyer/seller",
      title: "From a million genomes to clinical care",
      pillarLabel: "03 Personalise",
      pillars: ["03 Personalise"],
    },
    {
      time: "13:30 – 14:30",
      format: "Networking lunch",
      type: "Networking",
      title: "Networking lunch, open seating, with hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "14:30 – 14:45",
      format: "Keynote",
      type: "Keynote",
      title: "Integrated care: an AI-powered diagnostics and hospital ecosystem",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "14:45 – 15:00",
      format: "Case study",
      type: "Case study",
      title: "Clinical AI beyond the pilot",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "15:00 – 15:40",
      format: "Panel 3",
      type: "Panel",
      title: "Making diagnostic AI bankable: payment models, HTA, payer ROI and where capital flows next",
      pillarLabel: "04 Reimburse",
      pillars: ["04 Reimburse"],
    },
    {
      time: "15:40 – 16:15",
      format: "Innovation Showcase",
      type: "Showcase",
      title: "Five 5-minute elevator pitches",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "16:15 – 17:15",
      format: "Four parallel roundtables",
      type: "Roundtable",
      title: "Closed-door roundtables, 15–25 buyers each (see below)",
      pillarLabel: "01 · 02 · 03 · 04",
      pillars: ["01 Detect", "02 Diagnose", "03 Personalise", "04 Reimburse"],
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
      time: "08:30 – 09:30",
      format: "Registration & VIP breakfast",
      type: "Networking",
      title: "Registration and closed-door operations breakfast (by invitation)",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "09:30 – 09:50",
      format: "Welcome & government keynote",
      type: "Keynote",
      title: "Clinical AI in care delivery: governance, safety and what providers must evidence",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "09:50 – 10:05",
      format: "Keynote",
      type: "Keynote",
      title: "The AI-enabled hospital: what actually changed across the care pathway",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "10:05 – 10:25",
      format: "1:2 buyer/seller",
      type: "1:2 buyer/seller",
      title: "Ambient documentation at scale: clinician time, Arabic and English accuracy, and cost",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "10:25 – 11:05",
      format: "Panel 1",
      type: "Panel",
      title: "The operations case for clinical AI: length of stay, throughput and what gets funded in 2028",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "11:05 – 11:45",
      format: "Networking",
      type: "Networking",
      title: "Coffee, live demos and hosted introductions at the stands",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "11:45 – 12:00",
      format: "Fireside (1:1)",
      type: "Fireside",
      title: "The digital front door: access, booking and the no-show problem",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "12:00 – 12:15",
      format: "Fireside (1:1)",
      type: "Fireside",
      title: "Claims and revenue cycle AI: denials, leakage and turnaround",
      pillarLabel: "04 Reimburse",
      pillars: ["04 Reimburse"],
    },
    {
      time: "12:15 – 12:55",
      format: "Panel 2",
      type: "Panel",
      title: "Population health and predictive care: risk stratification, chronic disease and the evidence payers accept",
      pillarLabel: "05 Deliver and Buy · 04 Reimburse",
      pillars: ["05 Deliver and Buy", "04 Reimburse"],
    },
    {
      time: "12:55 – 13:10",
      format: "Case study",
      type: "Case study",
      title: "Virtual care and remote monitoring in production: enrolment, adherence and outcomes",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "13:10 – 13:30",
      format: "1:2 buyer/seller",
      type: "1:2 buyer/seller",
      title: "Nursing, workforce and rostering AI: the shift that actually gets filled",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "13:30 – 14:30",
      format: "Networking lunch",
      type: "Networking",
      title: "Networking lunch, open seating, with hosted introductions",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "14:30 – 14:45",
      format: "Keynote",
      type: "Keynote",
      title: "Running clinical AI safely: assurance, monitoring and the incident you have not had yet",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "14:45 – 15:00",
      format: "Case study",
      type: "Case study",
      title: "Mental health and digital therapeutics: referral, triage and measured outcomes",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "15:00 – 15:40",
      format: "Panel 3",
      type: "Panel",
      title: "Buying enterprise healthcare AI: consolidation, integration and exit rights",
      pillarLabel: "05 Deliver and Buy",
      pillars: ["05 Deliver and Buy"],
    },
    {
      time: "15:40 – 16:15",
      format: "Innovation Showcase",
      type: "Showcase",
      title: "Five 5-minute elevator pitches",
      pillarLabel: "All",
      pillars: allPillars,
    },
    {
      time: "16:15 – 17:15",
      format: "Four parallel roundtables",
      type: "Roundtable",
      title: "Closed-door roundtables, 15–25 buyers each (see below)",
      pillarLabel: "04 · 05",
      pillars: ["04 Reimburse", "05 Deliver and Buy"],
    },
    {
      time: "17:15",
      format: "Close",
      type: "Close",
      title: "Close of the two-day event",
      pillarLabel: "—",
      pillars: [],
    },
  ],
};

const roundtablesByDay: Record<DayId, { note: string; items: { title: string; desc: string }[] }> = {
  "day-1": {
    note: "15–25 buyers each. Seats are curated by the organiser.",
    items: [
      { title: "Roundtable 1 · Detect", desc: "Radiology, breast screening and enterprise PACS or VNA AI." },
      { title: "Roundtable 2 · Diagnose", desc: "Digital pathology and automated IVD lab economics." },
      { title: "Roundtable 3 · Personalise", desc: "Genomics, liquid biopsy and companion diagnostics." },
      {
        title: "Roundtable 4 · Reimburse and Buy",
        desc: "Payer coverage, health information exchange and enterprise AI procurement.",
      },
    ],
  },
  "day-2": {
    note: "15–25 buyers each. Seats are curated by the organiser.",
    items: [
      {
        title: "Roundtable 1 · Ambient AI",
        desc: "Ambient AI and clinical copilots: rollout, adoption and the cost per clinician.",
      },
      {
        title: "Roundtable 2 · Population health",
        desc: "Population health and payer analytics: the evidence that changes coverage.",
      },
      {
        title: "Roundtable 3 · Virtual care",
        desc: "Virtual care and the digital front door: access, enrolment and what patients actually use.",
      },
      {
        title: "Roundtable 4 · Procurement",
        desc: "Enterprise procurement and integration: consolidating point solutions onto the EHR.",
      },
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
      "Enterprise imaging IT, acute and neuro triage AI, radiology AI and teleradiology, AI orchestration and marketplaces, breast and lung screening AI, cardiac and quantitative imaging AI, MSK imaging AI, and point-of-care ultrasound.",
    onTheAgenda: [
      "Day 1 keynote: Diagnostics at population scale",
      "Day 1 panel: enterprise imaging and pathology AI across hospital networks",
      "Day 1 fireside: imaging AI validated on GCC data",
      "Day 1 Roundtable 1 · Detect",
    ],
    providers: [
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
      "Whole-slide digital pathology and pathology AI, histopathology and cytopathology AI, automated IVD lab economics, core lab, haematology, microbiology, AMR tracking, and point-of-care diagnostics.",
    onTheAgenda: [
      "Day 1 panel: enterprise imaging and pathology AI across hospital networks",
      "Day 1 case study: lab economics, digital pathology and IVD in production",
      "Day 1 Roundtable 2 · Diagnose",
    ],
    providers: [
      "8. Digital pathology and pathology AI",
      "9. Core lab, haematology, microbiology and point-of-care diagnostics",
    ],
  },
  {
    name: "Pillar 03 · Personalise",
    day: "Day 1",
    question: "How does genomic data become routine clinical decisions?",
    scope:
      "National genome programmes, clinical pharmacogenomics, precision oncology, liquid biopsy, companion diagnostics, and biobank data integration.",
    onTheAgenda: [
      "Day 1 panel: the business of precision oncology and companion diagnostics",
      "Day 1 1:2 session: from a million genomes to clinical care",
      "Day 1 Roundtable 3 · Personalise",
    ],
    providers: ["10. Genomics and precision medicine"],
  },
  {
    name: "Pillar 04 · Reimburse",
    day: "Day 1 and Day 2",
    question: "What does it take to get healthcare AI approved and paid for?",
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
    providers: [
      "11. Payer coverage, HTA and tariff systems",
      "12. Claims, revenue cycle and admin AI",
    ],
  },
  {
    name: "Pillar 05 · Deliver and Buy",
    day: "Day 2",
    question: "How do hospitals run AI across the care pathway, and who funds it?",
    scope:
      "Ambient documentation and clinical copilots, population health and predictive care, virtual care and the digital front door, mental health and digital therapeutics, workforce and rostering AI, enterprise procurement and integration, and sovereign cloud and healthcare cybersecurity.",
    onTheAgenda: [
      "Day 2 keynotes: the AI-enabled hospital; running clinical AI safely",
      "Day 2 1:2 sessions: ambient documentation at scale; nursing, workforce and rostering AI",
      "Day 2 panels: the operations case for clinical AI; population health and predictive care; buying enterprise healthcare AI",
      "Day 2 case studies: virtual care and remote monitoring; mental health and digital therapeutics",
      "Day 2 Roundtables 1, 3 and 4",
    ],
    providers: [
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
      "Chiefs of radiology and imaging directors",
      "Chiefs of pathology, lab directors and reference lab heads",
      "Heads of genomics, precision medicine and pharmacogenomics",
      "Payer CMOs and heads of claims and medical management",
      "Regulators and medical device and IVD registration leads",
    ],
  },
  {
    day: "Day 2 · Care delivery",
    roles: [
      "Hospital group CEOs, COOs, CMOs and CFOs",
      "Chief nursing officers and directors of clinical operations",
      "CIOs, CMIOs and chief AI or data officers",
      "Heads of digital health, virtual care and patient experience",
      "Procurement, GPO and biomedical engineering heads",
      "Investors in healthcare AI",
    ],
  },
];

const waysToSpeak = [
  {
    title: "Buyer-led panels",
    desc: "Three 40-minute panels a day, with three to four buyers and a moderator.",
  },
  {
    title: "Keynotes and fireside chats",
    desc: "15-minute keynotes and 1:1 firesides on approval, governance, genomics, integrated care and clinical safety.",
  },
  {
    title: "Case studies",
    desc: "15-minute case studies co-presented with a hospital, lab or payer buyer, showing results from a live deployment.",
  },
  {
    title: "1:2 buyer/seller sessions",
    desc: "20-minute sessions where a buyer and a solution provider present together.",
  },
  {
    title: "Roundtable hosts",
    desc: "Help lead one of eight closed-door roundtables of 15–25 buyers each.",
  },
];

const editorialChecklist = [
  "The clinical or operational problem",
  "The regulatory status",
  "The deployment status",
  "The supplier's actual role",
  "The controls applied",
  "The measurable result",
];

const speakerSteps = [
  {
    step: "1 · Apply",
    desc: "Send your topic, your preferred day and format, and the deployment evidence you will share.",
  },
  {
    step: "2 · Review",
    desc: "The content team reviews every application against the five pillars, the agenda and the editorial rule.",
  },
  {
    step: "3 · Confirm",
    desc: "Shortlisted speakers are contacted to agree the session and are announced in rounds.",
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
          <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(36px,5vw,60px)]">
            Two days. Two rooms. Three decisions.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            The two days are deliberately built for two different rooms. Day 1 is the diagnostics day: it leads with regulatory approval and runs through imaging AI validated on GCC data, digital pathology and lab economics, precision medicine, and the payer evidence that makes diagnostic AI bankable. Day 2 is care delivery and clinical operations: ambient documentation and clinical copilots, population health and predictive care, claims and revenue cycle, virtual care and the digital front door, mental health, workforce, and enterprise procurement.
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
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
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
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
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

      {/* Programme at a glance */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              Programme at a glance
            </span>
            <h2 className="m-0 text-[#08121E] font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              What&apos;s on the programme across two days
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {programmeTiles.map((tile) => (
              <div
                key={tile.title}
                className="p-6 rounded-[8px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]"
              >
                <strong className="block text-[#F15928] font-bold text-[36px] leading-none tabular-nums mb-2">
                  {tile.num}
                </strong>
                <h3 className="m-0 mb-1 text-[#08121E] font-extrabold text-[17px] leading-snug">{tile.title}</h3>
                <p className="m-0 text-[#334A63] text-[14px] leading-[1.5]">{tile.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formats, and why they work */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              Formats, and why they work
            </span>
            <h2 className="m-0 text-white font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Formats built for buyers, not pitches.
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {formatCards.map((card) => (
              <article
                key={card.title}
                className="p-7 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50"
              >
                <h3 className="m-0 mb-2.5 text-white font-extrabold text-[19px] leading-snug">{card.title}</h3>
                <p className="m-0 text-[#CCE1F1] text-[15px] leading-[1.6]">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The editorial rule */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="p-9 sm:p-11 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.25)] relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                The editorial rule
              </span>
              <h2 className="m-0 mb-3 text-white font-bold text-[clamp(26px,3.4vw,38px)] leading-[1.12]">
                Why regulators and group CMOs say yes.
              </h2>
              <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">{editorialRuleText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* The three decisions */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              The three decisions
            </span>
          </div>
          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
            {threeDecisions.map((d) => (
              <article key={d.title} className="p-7 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50">
                <h3 className="m-0 mb-3 text-white font-bold text-[26px] leading-snug">{d.title}</h3>
                <p className="m-0 mb-5 text-[#CCE1F1] text-[16px] leading-[1.6]">{d.question}</p>
                <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#33B1BD] mb-1.5">
                  In the room
                </span>
                <p className="m-0 text-[#CCE1F1] text-[14.5px] leading-[1.6]">{d.room}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What the summit is not */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="max-w-[780px] mb-12">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              What the summit is not
            </span>
            <h2 className="m-0 text-[#08121E] font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Clinical decisions, not an equipment hall.
            </h2>
          </div>

          <div className="grid grid-cols-6 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {summitIsNotCards.map((card, idx) => (
              <article
                key={card.title}
                className={`p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)] ${
                  idx < 3 ? "col-span-2" : "col-span-3"
                } max-lg:col-span-1`}
              >
                <h3 className="m-0 mb-2.5 text-[#08121E] font-extrabold text-[18.5px] leading-snug">
                  {card.title}
                </h3>
                <p className="m-0 text-[#334A63] text-[14.5px] leading-[1.6]">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Co-located event */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="p-7 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50">
            <span className="inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              Co-located event
            </span>
            <p className="m-0 mb-3 text-[#CCE1F1] text-[16px] leading-[1.65]">
              The summit runs co-located with World AI Show – Sovereign AI &amp; Cloud, which holds its own two-day agenda in a separate hall on the same dates. The two events share a venue and nothing on the stage.
            </p>
            {/* TODO: co-located event link to be confirmed (doc 02) */}
            <span className="font-bold text-white text-[15px]">World AI Show – Sovereign AI &amp; Cloud</span>
          </div>
        </div>
      </section>

      {/* Past Faculty Strip */}
      <SpeakersSection />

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
          <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(36px,5vw,60px)]">
            The UAE has moved past pilots. June is when budgets move.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            The UAE has moved past isolated hospital pilots to regulating, validating and deploying healthcare AI at national scale. Unified health data infrastructure connects providers across the emirates, federal and emirate regulatory frameworks for clinical AI have matured, and value-based insurance models are pushing payers and providers toward evidence-based coverage. Dubai is the commercial hub where regional hospital networks and payers lock in enterprise contracts.
          </p>
        </div>
      </section>

      {/* Why June Highlighted Panel */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="p-9 sm:p-11 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)] relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                Why June
              </span>
              <h2 className="m-0 mb-3 text-white font-bold text-[clamp(26px,3.4vw,38px)] leading-[1.12]">
                Timed for commercial conversion.
              </h2>
              <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">
                June 2027 sits at the close of Q2, when Q1 announcements give way to concrete H2 procurement decisions, and far enough from the January trade-show cycle that budgets have been re-set rather than spent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Five Market Catalysts */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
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
                <h3 className="m-0 mb-3 text-[#08121E] font-extrabold text-[20px] leading-snug">{item.title}</h3>
                <p className="m-0 text-[#334A63] text-[15.5px] leading-[1.65]">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Benchmarks Table (7 rows, plain-text sources) */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="max-w-[780px] mb-10">
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
              Evidence base
            </span>
            <h2 className="m-0 text-white font-bold text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.02em]">
              Verified benchmarks.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50">
            <table className="w-full border-collapse text-left min-w-[720px]">
              <thead>
                <tr className="border-b border-[#0069B8]/35 bg-[#08121E]">
                  <th className="p-5 font-sans text-[12px] uppercase tracking-[0.12em] text-[#33B1BD] w-[26%]">
                    Indicator
                  </th>
                  <th className="p-5 font-sans text-[12px] uppercase tracking-[0.12em] text-[#33B1BD] w-[50%]">
                    Benchmark
                  </th>
                  <th className="p-5 font-sans text-[12px] uppercase tracking-[0.12em] text-[#33B1BD] w-[24%]">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody>
                {verifiedBenchmarkRows.map((row) => (
                  <tr key={row.indicator} className="border-b border-[#0069B8]/20 last:border-b-0">
                    <td className="p-5 align-top font-bold text-white text-[14.5px] leading-snug">
                      {row.indicator}
                    </td>
                    <td className="p-5 align-top text-[#CCE1F1] text-[14.5px] leading-[1.6]">
                      {row.benchmark}
                    </td>
                    <td className="p-5 align-top text-[#F7F9FC]/65 text-[13px] leading-snug">{row.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The gap the summit closes */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="p-10 max-sm:p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)]">
            <h2 className="m-0 mb-4 text-[#08121E] font-bold text-[clamp(26px,3.6vw,40px)] leading-[1.1]">
              Approval is the starting line, not the finish.
            </h2>
            <p className="m-0 mb-7 text-[#334A63] text-[16.5px] leading-[1.65] max-w-[920px]">
              Healthcare AI is live in the UAE, but federal product registration is only the starting line. As diagnostic and clinical AI scales across the major delivery networks, commercial leaders face a multi-gate bottleneck: clearing federal SaMD and IVD approval does not guarantee adoption. Algorithms validated abroad still stall against local GCC clinical validation, emirate-level clinical AI risk governance, payer reimbursement evidence and enterprise procurement.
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
  const [selectedType, setSelectedType] = useState("All sessions");
  const [selectedPillar, setSelectedPillar] = useState("All pillars");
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
      const matchType = selectedType === "All sessions" || s.type === selectedType;
      const matchPillar = selectedPillar === "All pillars" || s.pillars.includes(selectedPillar);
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
          <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(36px,5vw,60px)]">
            Two days of decisions.
          </h1>
          <p className="mt-4 mb-2 text-white font-mono text-[15px] font-bold tracking-[0.8px]">
            Wednesday 2 – Thursday 3 June 2027 · Dubai, UAE · 08:30 – 17:15 each day
          </p>
          <p className="m-0 text-[#CCE1F1] text-[15px] leading-[1.6]">
            Session titles are confirmed. Speakers will be announced in rounds. The agenda may change.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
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
                  className={`scroll-mt-[150px] p-5 rounded-[8px] border text-left font-extrabold text-[16px] leading-snug transition-all cursor-pointer ${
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
                placeholder="Search sessions: imaging, pathology, genomics, HTA, ambient AI, claims, virtual care…"
                aria-label="Search agenda sessions"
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
              <p className="mt-2 mb-0 text-[#0069B8] font-bold text-[17px]">{day.dayLine}</p>
              <p className="mt-3 mb-0 text-[#334A63] text-[16px] leading-[1.65]">{day.intro}</p>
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
                      <span className="inline-block font-mono text-[14px] font-extrabold text-[#F15928] tabular-nums">
                        {session.time}
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-[4px] bg-[#08121E] text-white font-sans text-[10.5px] font-bold uppercase tracking-[0.12em]">
                          {session.format}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="m-0 text-[#08121E] font-extrabold text-[19px] leading-snug">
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
                    <h3 className="m-0 mb-2.5 text-[#0069B8] font-extrabold text-[19px] leading-snug">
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
          <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(36px,5vw,60px)]">
            Five pillars across two days.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            Diagnostics owns Day 1: Detect, Diagnose and Personalise, with the payer evidence that makes diagnostic AI bankable. Care delivery owns Day 2: where the larger operational budgets sit, from documentation and population health to claims, virtual care and workforce.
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

                <h2 className="m-0 mb-3 font-extrabold text-[20px] leading-[1.3] text-[#08121E]">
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
                    <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#33B1BD] font-bold mb-1.5">
                      On the agenda
                    </span>
                    <ul className="m-0 pl-4 space-y-1 text-[#334A63] text-[14px] leading-[1.55]">
                      {p.onTheAgenda.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="block font-sans text-[11px] uppercase tracking-[0.12em] text-[#F15928] font-bold mb-1.5">
                      Solution providers
                    </span>
                    <ul className="m-0 p-0 list-none space-y-1 text-[#334A63] text-[14px] leading-[1.55]">
                      {p.providers.map((item) => (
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
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto">
          <div className="p-9 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[680px]">
              <span className="inline-block font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-2">
                Across all pillars
              </span>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-[1.6]">
                21. Regional distributors and channel partners. Also welcome: consultancies and assurance partners, start-ups, academia and investors.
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
          <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(36px,5vw,60px)]">
            Speak where healthcare AI gets approved, reimbursed and bought.
          </h1>
          <p className="mt-5 mb-0 text-[#CCE1F1] text-[18px] leading-[1.65] max-sm:text-[15.5px]">
            We are building a faculty of 60+ speakers and hosted VIPs across two days. If you run AI on live patients, slides, genomes, claims or rosters, and can show what it took to get it validated, paid for and working in the workflow, we want you on stage.
          </p>
          <div className="mt-8">
            <a href="/dubai/healthcare/speaker-enquiry/" className="bb-btn-primary">
              Apply to Speak <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] text-[#08121E]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto space-y-16">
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
                  <h3 className="m-0 mb-4 text-[#0069B8] font-extrabold text-[20px] leading-snug">{col.day}</h3>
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
                  <h3 className="m-0 mb-2.5 text-[#08121E] font-extrabold text-[20px]">{item.title}</h3>
                  <p className="m-0 text-[#334A63] text-[15px] leading-[1.6]">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>

          {/* The editorial rule */}
          <div className="p-9 max-sm:p-6 rounded-[10px] border border-[#009EAD]/45 bg-[#002A4A]/50 text-white relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
            <div className="pl-3 sm:pl-4">
              <h2 className="m-0 mb-4 text-white font-bold text-[clamp(24px,3.2vw,34px)] leading-[1.12]">
                What every session must show
              </h2>
              <p className="m-0 mb-5 text-[#CCE1F1] text-[16px] leading-[1.65]">{editorialRuleText}</p>
              <ul className="m-0 pl-0 list-none grid grid-cols-2 gap-x-6 gap-y-2.5 max-sm:grid-cols-1">
                {editorialChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[#CCE1F1] text-[15.5px] leading-[1.6]">
                    <span className="text-[#F15928] font-bold mt-0.5">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Solution providers note box */}
          <div className="p-9 max-sm:p-6 rounded-[10px] border border-[#009EAD]/45 bg-[#08121E] text-white flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[700px]">
              <h3 className="m-0 mb-2 text-white font-bold text-[24px]">Are you a solution provider?</h3>
              <p className="m-0 text-[#CCE1F1] text-[15.5px] leading-[1.65]">
                Panels are buyer-led, with at most one sponsor seat and never a sponsor majority. Solution providers take the stage through a sponsorship package, which can include a keynote, case study, fireside chat, 1:2 session, panel seat or panel moderation, always built around a named buyer or a real deployment. Government and regulator stage time is never sold.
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
