import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FooterSection } from "../components/sections/FooterSection";
import { Header } from "../components/sections/Header";
import { StandardClosingBand } from "../components/sections/CTASection";
import { AttendStats } from "./AttendStats";
import { AttendFaq } from "./AttendFaq";
import { CopyBlock } from "./CopyBlock";
import { DelegateApplicationForm } from "./DelegateApplicationForm";

export const metadata: Metadata = {
  title: "Attend | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Two ways in: a complimentary Delegate Pass for qualified hospital, lab, payer and regulator leaders, or a paid Business Pass for solution providers. Dubai, 2–3 June 2027.",
};

const attendSubNav = ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"];

const BUSINESS_PASS_HREF = "/dubai/healthcare/attend/#two-ways";
const DELEGATE_HREF = "/dubai/healthcare/attend/delegate/";
const SPONSOR_ENQUIRY_HREF = "/dubai/healthcare/sponsorship-enquiry/";

type CardItem = { title: string; text: string };

/* ---------- shared building blocks ---------- */

type Surface = "dark" | "light" | "white" | "ice";

export function ArrowButton({
  children,
  href = SPONSOR_ENQUIRY_HREF,
  variant = "solid",
}: {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "outline" | "outline-light";
}) {
  const variantClass =
    variant === "solid"
      ? "bb-btn-primary"
      : variant === "outline-light"
      ? "bb-btn-outline-light"
      : "bb-btn-outline-dark";
  return (
    <a className={variantClass} href={href}>
      {children}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="bb-btn-arrow w-[15px] h-[15px] object-contain" aria-hidden="true">
        <path d="M3.33334 8H12.6667" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.66666 4L12.6667 8L8.66666 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}

function Hero({
  image,
  eyebrow,
  title,
  text,
  children,
  id,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  text?: string;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="relative min-h-[560px] flex items-end px-[max(16px,calc((100vw-1320px)/2+40px))] page-hero-subnav-top pb-[76px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat max-sm:min-h-[460px] max-sm:px-[16px] max-sm:pb-[56px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.6) 55%, rgba(8, 18, 30, 0.2) 100%), url("/dubai/healthcare/images/Attend/${image}")`,
      }}
    >
      <div className="relative z-10 w-full">
        <p className="m-0 mb-[18px] text-[#33B1BD] text-[13px] font-bold tracking-[0.14em] uppercase select-none font-sans">{eyebrow}</p>
        <h1 className="m-0 max-w-[980px] text-white font-bold leading-[1.06] tracking-[-0.01em] text-[clamp(38px,5.2vw,64px)] max-sm:text-[34px]">{title}</h1>
        {text && <p className="max-w-[900px] mt-[24px] mb-0 text-[#CCE1F1] text-[19px] leading-normal">{text}</p>}
        {children && <div className="flex flex-wrap gap-3.5 mt-9 max-sm:flex-col max-sm:items-start max-sm:gap-4">{children}</div>}
      </div>
    </section>
  );
}

function Section({
  id,
  title,
  intro,
  children,
  center = false,
  surface = "dark",
}: {
  id?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  center?: boolean;
  surface?: Surface;
}) {
  const isLight = surface !== "dark";
  const bgClass =
    surface === "white"
      ? "bg-white border-[#CCE1F1]"
      : surface === "light"
      ? "bg-[#F7F9FC] border-[#CCE1F1]"
      : surface === "ice"
      ? "bg-[#E5F0F8] border-[#CCE1F1]"
      : "bg-[#08121E] border-[#0069B8]/35";
  return (
    <section id={id} className={`py-10 sm:py-12 lg:py-14 border-t scroll-mt-[120px] ${bgClass}`}>
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
        {title && (
          <h2
            className={`m-0 mb-4 font-bold leading-[1.08] tracking-[-0.02em] text-[clamp(32px,4.2vw,48px)] max-sm:text-[30px] ${
              isLight ? "text-[#08121E]" : "text-white"
            } ${center ? "text-center" : ""}`}
          >
            {title}
          </h2>
        )}
        {intro && (
          <div
            className={`mb-10 text-[17px] leading-[1.65] max-w-[900px] ${
              isLight ? "text-[#334A63]" : "text-[#CCE1F1]"
            } ${center ? "mx-auto text-center" : ""}`}
          >
            {intro}
          </div>
        )}
        {!intro && title && <div className="mb-6" />}
        {children}
      </div>
    </section>
  );
}

function Card({ item, light = false }: { item: CardItem; light?: boolean }) {
  return (
    <article
      className={
        light
          ? "group relative p-7 border border-[#CCE1F1] rounded-[8px] bg-white shadow-[0_8px_24px_rgba(8,18,30,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0069B8] hover:bg-[#F2F7FB]"
          : "group relative p-7 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 shadow-[0_18px_46px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#009EAD]"
      }
    >
      <span className={`block w-2.5 h-2.5 mb-5 rounded-full ${light ? "bg-[#0069B8]" : "bg-[#009EAD]"}`} aria-hidden="true" />
      <h3
        className={`m-0 mb-2.5 font-bold text-[18px] leading-tight transition-colors duration-200 ${
          light ? "text-[#08121E] group-hover:text-[#0069B8]" : "text-white group-hover:text-[#33B1BD]"
        }`}
      >
        {item.title}
      </h3>
      <p className={`m-0 text-[15px] leading-relaxed ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>{item.text}</p>
    </article>
  );
}

function CardGrid({ items, cols = 3, light = false }: { items: CardItem[]; cols?: 2 | 3 | 4; light?: boolean }) {
  const colClass = cols === 4 ? "grid-cols-4" : cols === 2 ? "grid-cols-2" : "grid-cols-3";
  return (
    <div className={`grid ${colClass} gap-4 max-[980px]:grid-cols-2 max-sm:grid-cols-1`}>
      {items.map((item) => (
        <Card item={item} light={light} key={item.title} />
      ))}
    </div>
  );
}

function TagList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3 m-0 p-0 list-none">
      {items.map((t) => (
        <li
          key={t}
          className={
            light
              ? "px-4 py-2.5 border border-[#CCE1F1] rounded-[4px] bg-white text-[#08121E] font-medium text-[15px]"
              : "px-4 py-2.5 border border-[#0069B8]/40 rounded-[4px] bg-[#002A4A]/50 text-[#CCE1F1] text-[15px]"
          }
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items, cols = 1, light = false }: { items: string[]; cols?: 1 | 2; light?: boolean }) {
  return (
    <ul className={`grid ${cols === 2 ? "grid-cols-2" : "grid-cols-1"} gap-x-10 gap-y-3.5 m-0 p-0 list-none max-[980px]:grid-cols-1`}>
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3 text-[16px] leading-[1.55] ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>
          <span className={`font-bold ${light ? "text-[#0069B8]" : "text-[#33B1BD]"}`} aria-hidden="true">✓</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function EnquiryBand({
  heading,
  text,
  button,
  href,
  smallLink,
  light = true,
}: {
  heading: string;
  text?: string;
  button: string;
  href: string;
  smallLink?: { text: string; href: string };
  light?: boolean;
}) {
  return (
    <section
      className={`py-10 sm:py-12 lg:py-14 border-t ${
        light ? "bg-[#E5F0F8] border-[#CCE1F1]" : "bg-[#08121E] border-[#0069B8]/35"
      }`}
    >
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
        <div
          className={`p-12 max-sm:p-8 rounded-[10px] border text-center ${
            light
              ? "border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]"
              : "border-[#009EAD]/45 bg-[#002A4A]/50"
          }`}
        >
          <h2 className={`m-0 mb-4 font-bold leading-[1.1] text-[clamp(28px,3.6vw,42px)] ${light ? "text-[#08121E]" : "text-white"}`}>
            {heading}
          </h2>
          {text && (
            <p className={`max-w-[720px] mx-auto mt-0 mb-8 text-[17px] leading-[1.6] ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>
              {text}
            </p>
          )}
          <div className={`flex justify-center ${text ? "" : "mt-8"}`}>
            <ArrowButton href={href}>{button}</ArrowButton>
          </div>
          {smallLink && (
            <p className={`m-0 mt-5 text-[14px] ${light ? "text-[#475D75]" : "text-[#CCE1F1]"}`}>
              <a
                href={smallLink.href}
                className={`underline font-medium transition-colors ${
                  light ? "text-[#0069B8] hover:text-[#08121E]" : "text-[#33B1BD] hover:text-white"
                }`}
              >
                {smallLink.text} →
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Overview ---------- */

const whyAttend: CardItem[] = [
  { title: "Evidence from live deployments", text: "Every session states the problem, the regulatory and deployment status, the supplier’s role and the measurable result." },
  { title: "The people who sign off", text: "Regulators, payers and hospital leaders setting out what they will approve, cover and buy." },
  { title: "Closed-door access", text: "Eight roundtables of 15–25 buyers, and a closed-door VIP breakfast each morning." },
];

const roomSegments: { name: string; share: number; titles: string }[] = [
  { name: "Imaging and radiology", share: 13, titles: "Chief of Radiology, Imaging Director" },
  { name: "Pathology and laboratories", share: 12, titles: "Chief of Pathology, Lab Director" },
  { name: "Hospital executives", share: 11, titles: "CEO, CMO, COO, CFO" },
  { name: "Digital, data and IT", share: 10, titles: "CIO, CMIO, Chief AI or Data Officer" },
  { name: "Procurement and biomedical", share: 9, titles: "Head of Procurement, Biomedical Engineering Head" },
  { name: "Independent chains and polyclinics", share: 9, titles: "Group CEO, Medical Director" },
  { name: "Clinical service heads", share: 8, titles: "Heads of Oncology, Cardiology, Neurology" },
  { name: "Payers and regulators", share: 8, titles: "Payer CMO, Head of Claims, Registration Lead" },
  { name: "Genomics and precision medicine", share: 7, titles: "Head of Genomics, Clinical Geneticist" },
  { name: "Nursing and clinical operations", share: 6, titles: "Chief Nursing Officer, Director of Clinical Operations" },
  { name: "Government health bodies", share: 4, titles: "Screening or Digital Health Programme Director" },
  { name: "Investors and corporate development", share: 3, titles: "Investment Partner, Corporate Development Head" },
];

function RoomComposition() {
  return (
    <div className="p-6 border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50 max-sm:p-4">
      {roomSegments.map((s) => (
        <details key={s.name} title={s.titles} className="group border-b border-[#0069B8]/25 last:border-b-0">
          <summary className="grid grid-cols-[minmax(0,260px)_1fr_48px] items-center gap-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden max-sm:grid-cols-[1fr_48px] max-sm:gap-y-2">
            <span className="text-white font-bold text-[15px] group-hover:text-[#33B1BD] transition-colors">{s.name}</span>
            <span className="h-3 rounded-full bg-[#08121E] overflow-hidden max-sm:col-span-2 max-sm:order-3">
              <span className="block h-full rounded-full bg-[#009EAD]" style={{ width: `${(s.share / 13) * 100}%` }} />
            </span>
            <span className="text-right text-[#33B1BD] font-extrabold text-[15px] font-mono">{s.share}%</span>
          </summary>
          <p className="m-0 pb-4 text-[#CCE1F1] text-[14px] leading-relaxed">{s.titles}</p>
        </details>
      ))}
    </div>
  );
}

const dayRows: { label: string; d1: string; d2: string }[] = [
  { label: "Theme", d1: "Diagnostics: approval, imaging, pathology and precision medicine", d2: "Care delivery and clinical operations" },
  { label: "Who", d1: "Radiology and pathology chiefs, lab directors, genomics heads, regulators, payers", d2: "COOs, CMOs, CFOs, CNOs, CMIOs, digital health, payers, procurement" },
  { label: "The question", d1: "Is it approved, validated here, and paid for?", d2: "Does it work in the workflow, and what does it cost to run?" },
  { label: "Government voice", d1: "Federal device and IVD regulator", d2: "Emirate care-delivery and clinical governance authority" },
  { label: "Solutions in focus", d1: "Imaging, pathology, IVD, genomics", d2: "Ambient AI, population health, claims, virtual care, workforce, integration" },
];

function DayComparison() {
  return (
    <div className="overflow-x-auto border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead>
          <tr className="border-b border-[#0069B8]/40">
            <th className="px-5 py-4" />
            <th className="px-5 py-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Day 1 · Wed 2 June</th>
            <th className="px-5 py-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Day 2 · Thu 3 June</th>
          </tr>
        </thead>
        <tbody>
          {dayRows.map((r) => (
            <tr key={r.label} className="border-b border-[#0069B8]/20 last:border-b-0 align-top">
              <th scope="row" className="px-5 py-4 text-white font-extrabold text-[15px]">{r.label}</th>
              <td className="px-5 py-4 text-[#CCE1F1] text-[15px] leading-relaxed">{r.d1}</td>
              <td className="px-5 py-4 text-[#CCE1F1] text-[15px] leading-relaxed">{r.d2}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const attendOverviewFaqs: { q: string; a: string }[] = [
  { q: "What is it?", a: "A two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought." },
  { q: "When and where?", a: "Wed 2 and Thu 3 June 2027, 08:30 – 17:15, Dubai. Venue to be announced." },
  { q: "How are the days different?", a: "Day 1 is diagnostics. Day 2 is care delivery and clinical operations." },
  { q: "How do I attend?", a: "Buyers apply for a complimentary Delegate Pass. Solution providers book a Business Pass or sponsor." },
  { q: "How do I meet sponsors?", a: "Our team introduces you in person at their stands during networking and lunch." },
  { q: "Can start-ups take part?", a: "Yes, through Start-up Pods for early-stage companies." },
  { q: "What is Sovereign AI & Cloud?", a: "A separate, co-located event: same venue and dates, its own hall and agenda." },
  { q: "How is my data used?", a: "Contact data is shared only with your consent, under UAE PDPL." },
];

export function AttendOverviewSection() {
  return (
    <>
      <Hero
        id="overview"
        image="Overview-banner.webp"
        eyebrow="Attend · 2–3 June 2027 · Dubai"
        title={<>One venue. Two days. <span className="text-[#33B1BD]">Three decisions.</span></>}
        text="Healthcare AI is live in the UAE, but federal product registration is only the starting line. Algorithms validated abroad still stall against local clinical validation, emirate AI governance, payer evidence and enterprise procurement."
      >
        <ArrowButton href={DELEGATE_HREF}>Apply for Delegate Pass</ArrowButton>
        <ArrowButton href={SPONSOR_ENQUIRY_HREF} variant="outline">Enquire for Sponsorship</ArrowButton>
      </Hero>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#E5F0F8] border-t border-[#CCE1F1]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <AttendStats theme="light" />
        </div>
      </section>

      <Section surface="white" title={<>Two days that end in <span className="text-[#0069B8]">decisions.</span></>}>
        <div className="grid gap-5 max-w-[960px] text-[#334A63] text-[17px] leading-[1.7]">
          <p className="m-0">
            300+ decision-makers from hospital groups, labs, payers, regulators and investors in one curated room, with 75–80% targeted as buyers and every sponsor matched to them in advance. Co-located with World AI Show – Sovereign AI &amp; Cloud.
          </p>
        </div>
      </Section>

      <Section id="which-day" title={<>Split by buyer, <span className="text-[#33B1BD]">not by topic.</span></>}>
        <DayComparison />
      </Section>

      <Section surface="light" title={<>Why <span className="text-[#0069B8]">attend</span></>}>
        <CardGrid items={whyAttend} light />
      </Section>

      <Section id="room-composition" title={<>Room <span className="text-[#33B1BD]">composition</span></>}>
        <RoomComposition />
        <p className="mt-5 mb-0 text-[#CCE1F1] text-[14px] leading-relaxed">
          Projected buyer mix across both days; estimates until registration data replaces them. Day 1 leans to radiology, pathology, genomics, regulators and payers; Day 2 to operations, nursing, finance, digital health and procurement.
        </p>
      </Section>

      <Section surface="light" id="two-ways" title={<>Two ways into <span className="text-[#0069B8]">the room</span></>} center>
        <div className="grid grid-cols-2 gap-6 max-[980px]:grid-cols-1">
          <div className="flex flex-col justify-between p-9 rounded-[10px] border border-[#F15928]/60 bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <div>
              <h3 className="m-0 mb-5 text-[#08121E] font-bold text-[25px] leading-[1.2]">Delegate Pass · Complimentary</h3>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">For</p>
              <p className="m-0 mb-5 text-[#334A63] text-[16px] leading-[1.6]">Hospital, lab, payer and regulator leaders</p>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">How</p>
              <p className="m-0 mb-8 text-[#334A63] text-[16px] leading-[1.6]">By invitation, vetted against an active mandate</p>
            </div>
            <div><ArrowButton href={DELEGATE_HREF}>Apply for Delegate Pass</ArrowButton></div>
          </div>
          <div className="flex flex-col justify-between p-9 rounded-[10px] border border-[#0069B8]/40 bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <div>
              <h3 className="m-0 mb-5 text-[#08121E] font-bold text-[25px] leading-[1.2]">Business Pass · Paid</h3>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">For</p>
              <p className="m-0 mb-5 text-[#334A63] text-[16px] leading-[1.6]">Solution providers and consultancies</p>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">How</p>
              <p className="m-0 mb-8 text-[#334A63] text-[16px] leading-[1.6]">Capped quota to protect the buyer ratio</p>
            </div>
            <div><ArrowButton href={BUSINESS_PASS_HREF} variant="outline-light">Book a Business Pass</ArrowButton></div>
          </div>
        </div>
      </Section>

      <Section title={<>Other ways to <span className="text-[#33B1BD]">take part</span></>}>
        <div className="grid grid-cols-4 gap-4 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
          {[
            { t: "Sponsor & Exhibit", d: "Stands from 4 to 18 sqm for both days, stage roles and six to ten hosted introductions", h: "/dubai/healthcare/attend/sponsor/" },
            { t: "Ecosystem & Alliance Partner Table", d: "For health authorities, public hospital groups, payers and universities", h: "/dubai/healthcare/attend/association-partner/#ecosystem" },
            { t: "Media Partner", d: "Coverage, interviews and content partnerships", h: "/dubai/healthcare/attend/media-partner/" },
            { t: "Association Partner", d: "For medical, lab, genomics, nursing, payer and health-tech bodies", h: "/dubai/healthcare/attend/association-partner/" },
          ].map((c) => (
            <a key={c.t} href={c.h} className="group block p-7 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-[#009EAD]">
              <h3 className="m-0 mb-2.5 text-white font-bold text-[20px] group-hover:text-[#33B1BD] transition-colors">{c.t} <span aria-hidden="true">→</span></h3>
              <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">{c.d}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section surface="light" title={<>Frequently asked <span className="text-[#0069B8]">questions</span></>} center>
        <AttendFaq faqs={attendOverviewFaqs} theme="light" />
      </Section>

      <StandardClosingBand />
    </>
  );
}

/* ---------- Delegate Pass ---------- */

const eligibleRoles = [
  "Hospital group C-suite and CNOs",
  "Radiology and pathology chiefs",
  "Lab and genomics heads",
  "CIOs and CMIOs",
  "Payer CMOs and heads of claims",
  "Procurement and biomedical heads",
  "Clinical service heads",
  "Government health regulators",
];

const passInclusions = [
  "Full stage programme for your day",
  "Closed-door roundtable seat, subject to availability",
  "Hosted introductions to the providers you choose",
  "Live demos and Innovation Showcase",
  "Lunch, coffee and the attendee app",
];

export function AttendDelegateSection() {
  return (
    <>
      <Hero
        image="Delegates-banner.webp"
        eyebrow="Delegate Pass · Complimentary"
        title={<>Your seat where <span className="text-[#33B1BD]">healthcare AI gets decided.</span></>}
        text="The Delegate Pass is complimentary and by invitation for senior hospital, laboratory, genomics, nursing, operations, payer and regulatory leaders with an active mandate to approve, fund or deploy healthcare AI."
      >
        <ArrowButton href="#delegate-application">Apply for your Delegate Pass</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Choose your <span className="text-[#0069B8]">day</span></>}>
        <CardGrid
          cols={2}
          light
          items={[
            { title: "Day 1 · Wed 2 June", text: "Diagnostics. For radiology, pathology, genomics, regulators and payers." },
            { title: "Day 2 · Thu 3 June", text: "Care delivery. For operations, nursing, finance, digital health and procurement." },
          ]}
        />
        <p className="mt-6 mb-0 text-[#334A63] text-[16px] leading-[1.6]">
          Many hospital groups send different leaders on each day. Apply for the day that matches your role, or both.
        </p>
      </Section>

      <Section surface="white" title={<>Who it <span className="text-[#0069B8]">is for</span></>}>
        <TagList items={eligibleRoles} light />
      </Section>

      <Section title={<>What your pass <span className="text-[#33B1BD]">includes</span></>}>
        <CheckList items={passInclusions} />
      </Section>

      <Section surface="light" title={<>How it <span className="text-[#0069B8]">works</span></>}>
        <div className="grid grid-cols-3 gap-4 max-[980px]:grid-cols-1">
          {[
            { t: "1 · Apply", d: "Tell us your role and the AI decisions you own." },
            { t: "2 · Review", d: "We check for an active mandate." },
            { t: "3 · Confirm", d: "Receive your pass and app access." },
          ].map((s) => (
            <Card key={s.t} light item={{ title: s.t, text: s.d }} />
          ))}
        </div>
      </Section>

      <Section id="delegate-application" title={<>Apply for your <span className="text-[#33B1BD]">Delegate Pass</span></>}>
        <DelegateApplicationForm />
      </Section>

      <Section surface="light" title={<>Not a <span className="text-[#0069B8]">buyer?</span></>}>
        <div className="p-8 border border-[#F15928]/50 rounded-[10px] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)]">
          <p className="m-0 mb-7 max-w-[860px] text-[#334A63] text-[17px] leading-[1.65]">
            Solution providers are not eligible. Book a Business Pass or enquire about sponsorship.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <ArrowButton href={BUSINESS_PASS_HREF}>Book a Business Pass</ArrowButton>
            <ArrowButton href={SPONSOR_ENQUIRY_HREF} variant="outline-light">Enquire for Sponsorship</ArrowButton>
          </div>
        </div>
      </Section>

      <StandardClosingBand />
    </>
  );
}

/* ---------- Sponsor & Exhibit ---------- */

const whySponsor: CardItem[] = [
  { title: "Named buyers, not footfall", text: "Six to ten hosted introductions at your stand, from a pre-qualified list you see in advance." },
  { title: "Two distinct buyer rooms", text: "Diagnostics leadership on Day 1; operations, nursing, finance and digital on Day 2." },
  { title: "Thought leadership with a buyer attached", text: "Every sponsored session is built around a named problem or real deployment." },
  { title: "Closed-door access", text: "Eight roundtables across two days, 15–25 buyers each." },
  { title: "Content that lasts", text: "Onsite podcasts, the post-event report and the attendee list, shared with consent." },
];

const introSteps: CardItem[] = [
  { title: "1 · Choose", text: "See the registration list in advance." },
  { title: "2 · We introduce", text: "Our team brings named buyers to your stand during networking and lunch. No pre-scheduled slots." },
  { title: "3 · Follow up", text: "Receive the consented attendee list." },
];

const packageHeaders = ["Package", "Stand", "Stage", "Roundtable", "Hosted intros"];
const packages: string[][] = [
  ["Headline", "18 sqm", "Session and panel seat", "Dedicated", "10"],
  ["Platinum", "15 sqm", "Session and panel moderation", "Dedicated", "8"],
  ["Gold", "12 sqm", "Session", "—", "6"],
  ["Silver", "9 sqm", "Panel seat", "—", "6"],
  ["Bronze", "9 sqm", "—", "—", "6"],
  ["Premium Exhibitor", "4 sqm", "—", "—", "—"],
  ["Start-up or Exhibitor Pod", "Pod", "—", "—", "—"],
];

const addOns: CardItem[] = [
  { title: "Roundtable Sponsor", text: "A dedicated 60-minute closed-door session with 15+ of your target buyers." },
  { title: "Branding", text: "Lanyards, badges, delegate bags, coffee breaks or the networking lunch." },
  { title: "Innovation elevator pitch", text: "A 5-minute pitch to the full room, one of five slots each day." },
  { title: "LinkedIn podcast stream", text: "Your onsite podcast streamed as a LinkedIn event after the summit." },
];

const solutionCategories = [
  { pillar: "01 Detect", cats: "1. Imaging systems and enterprise imaging IT · 2. Acute and neuro triage AI · 3. Radiology AI, teleradiology and reporting · 4. Radiology AI orchestration and marketplaces · 5. Cancer screening AI (breast, lung) · 6. Cardiac and quantitative imaging AI · 7. MSK imaging AI and point-of-care ultrasound" },
  { pillar: "02 Diagnose", cats: "8. Digital pathology and pathology AI · 9. Core lab, haematology, microbiology and point-of-care diagnostics" },
  { pillar: "03 Personalise", cats: "10. Genomics and precision medicine" },
  { pillar: "04 Reimburse", cats: "11. Payer coverage, HTA and tariff systems · 12. Claims, revenue cycle and admin AI" },
  { pillar: "05 Deliver and Buy", cats: "13. Ambient documentation, decision support and GenAI agents · 14. Population health, predictive and monitoring · 15. Virtual care, digital front door and patient engagement · 16. Mental health and digital therapeutics · 17. Nursing, workforce and rostering AI · 18. Systems integration, EHR and interoperability · 19. Sovereign cloud, data centres and AI compute · 20. Healthcare cybersecurity" },
  { pillar: "Across all pillars", cats: "21. Regional distributors and channel partners. Also welcome: consultancies and assurance partners, start-ups, academia and investors." },
];

export function AttendSponsorSection() {
  return (
    <>
      <Hero
        image="Sponsor-banner.webp"
        eyebrow="Sponsor & Exhibit"
        title={<>Meetings with named buyers, <span className="text-[#33B1BD]">not just a stand.</span></>}
        text="Middle East hospital groups, reference labs and payers are deciding now which healthcare AI they will approve, reimburse and buy for 2027–28. World AI Show – Healthcare & Diagnostics puts your team directly in front of those named buyers."
      >
        <ArrowButton href={SPONSOR_ENQUIRY_HREF}>Request the Sponsorship Prospectus</ArrowButton>
      </Hero>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#E5F0F8] border-t border-[#CCE1F1]">
        <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
          <AttendStats theme="light" variant="sponsor" />
        </div>
      </section>

      <Section surface="white" title={<>The <span className="text-[#0069B8]">proposition</span></>}>
        <div className="grid gap-5 max-w-[960px] text-[#334A63] text-[17px] leading-[1.7]">
          <p className="m-0">This is not a crowded equipment exhibition selling footfall. Between 75 and 80 per cent of 300+ decision-makers are targeted as qualified buyers across imaging, pathology, genomics, hospital C-suites, nursing and operations, procurement, payers and regulators.</p>
          <p className="m-0">Day 1 reaches diagnostics leadership with regulators and payers. Day 2 reaches the operating, medical, financial and nursing officers who own the care pathway and its budgets. One stand reaches both.</p>
        </div>
      </Section>

      <Section title={<>Why <span className="text-[#33B1BD]">sponsor</span></>}>
        <CardGrid items={whySponsor} />
      </Section>

      <Section surface="light" title={<>How introductions <span className="text-[#0069B8]">work</span></>}>
        <CardGrid items={introSteps} light />
      </Section>

      <Section id="packages" title={<>Packages</>}>
        <div className="overflow-x-auto border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#0069B8]/40">
                {packageHeaders.map((h) => (
                  <th key={h} className="px-5 py-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {packages.map((p) => (
                <tr key={p[0]} className="border-b border-[#0069B8]/20 last:border-b-0 align-top">
                  <th scope="row" className="px-5 py-4 text-white font-extrabold text-[16px]">{p[0]}</th>
                  {p.slice(1).map((cell, i) => (
                    <td key={i} className="px-5 py-4 text-[#CCE1F1] text-[15px]">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 mb-0 text-[#CCE1F1] text-[14px] leading-relaxed">
          Every stand runs both days. Full deliverables, VIP passes and add-ons are in the prospectus.
        </p>
        <p className="mt-3 mb-0 text-[#CCE1F1] text-[14px] leading-relaxed">
          Fit both events? Ask about a bundle with World AI Show – Sovereign AI &amp; Cloud.
        </p>
      </Section>

      <Section surface="light" title={<>Add-<span className="text-[#0069B8]">ons</span></>} intro="Available from Bronze up.">
        <CardGrid items={addOns} cols={4} light />
      </Section>

      <Section title={<>Start-up <span className="text-[#33B1BD]">Pods</span></>}>
        <div className="p-8 border border-[#009EAD]/55 rounded-[10px] bg-[#002A4A]/50">
          <p className="m-0 max-w-[860px] text-[#CCE1F1] text-[17px] leading-[1.65]">
            For bootstrapped or pre-seed companies, incorporated from January 2024, under US$1M revenue.
          </p>
        </div>
      </Section>

      <Section surface="white" title={<>Who should sponsor <span className="text-[#0069B8]">or exhibit</span></>}>
        <div className="grid gap-4">
          {solutionCategories.map((r) => (
            <div key={r.pillar} className="grid grid-cols-[220px_1fr] gap-6 p-6 border border-[#CCE1F1] rounded-[8px] bg-[#F7F9FC] max-[980px]:grid-cols-1 max-[980px]:gap-2">
              <h3 className="m-0 text-[#0069B8] font-bold text-[18px]">{r.pillar}</h3>
              <p className="m-0 text-[#334A63] text-[15px] leading-relaxed">{r.cats}</p>
            </div>
          ))}
        </div>
      </Section>

      <EnquiryBand
        heading="Put your solution in front of the buyers who decide."
        button="Enquire for Sponsorship"
        href={SPONSOR_ENQUIRY_HREF}
        smallLink={{
          text: "Public-sector organisation? See the Ecosystem Partner Table",
          href: "/dubai/healthcare/attend/association-partner/#ecosystem",
        }}
      />

      <StandardClosingBand />
    </>
  );
}

/* ---------- Media Partner ---------- */

const mediaWhy: CardItem[] = [
  { title: "Both days", text: "Accreditation for Day 1 and Day 2." },
  { title: "Interviews", text: "With speakers, subject to availability." },
  { title: "Report launch", text: "GCC Diagnostic AI Buyer Readiness Report 2027, on stage Day 1." },
  { title: "Visibility", text: "Your logo as an official media partner." },
  { title: "Stories with numbers", text: "Every session states the status, the supplier’s role and the measurable result." },
  { title: "Media kit", text: "Press background, speaker announcements and approved descriptions." },
];

const storyThemes = [
  "Imaging AI",
  "Digital pathology",
  "Genomics",
  "SaMD approval",
  "Payer coverage and HTA",
  "Ambient AI",
  "Claims AI",
  "Virtual care",
  "Workforce AI",
  "Enterprise procurement",
];

const MEDIA_DESCRIPTOR = "Dubai’s buyer-led executive forum bridging diagnostic AI validation, payer reimbursement and care-delivery deployment.";
const MEDIA_SHORT =
  "World AI Show – Healthcare & Diagnostics is the two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. Convening 300+ decision-makers from hospital groups, laboratories, payers and regulators on 2–3 June 2027 in Dubai. Event by Trescon.";
const MEDIA_PRESS = [
  "Healthcare artificial intelligence across the Middle East has reached a commercial turning point. While algorithms continue to demonstrate diagnostic promise, hospital networks, reference laboratories and health insurers face decisive hurdles before scaling: software as a medical device authorisation on local GCC data, health technology assessment and payer reimbursement, and multi-site integration across imaging, laboratory and electronic health record infrastructures. Beyond diagnostics, the larger operational budgets — documentation, population health, claims, virtual care and workforce — face the same evidence problem with none of the regulatory clarity.",
  "World AI Show – Healthcare & Diagnostics is the two-day executive summit engineered to resolve those bottlenecks. Taking place on 2–3 June 2027 in Dubai, it convenes 300+ decision-makers including hospital group CEOs and chief medical, operating, financial and nursing officers, chiefs of radiology and pathology, genomics directors, health insurers and regulatory leaders.",
  "The two days address two different rooms. Day 1 covers the diagnostic pathway end to end, from federal authorisation through imaging and pathology AI to precision medicine and payer coverage. Day 2 covers care delivery and clinical operations, where AI meets the workflow: ambient documentation, predictive and population health, claims and revenue cycle, virtual care and the digital front door, mental health, workforce, and the enterprise procurement decisions that consolidate point solutions.",
  "Organised by Trescon, the team behind 48 editions of World AI Show across Asia-Pacific and the Middle East and North Africa, the summit departs from high-volume medical equipment expos in favour of buyer-led panels, co-presented clinical case studies and eight closed-door roundtables. Regulator stage time is never sold, no panel carries a sponsor majority, and every case study names the buyer, the supplier’s role, the deployment status and the measurable result.",
].join("\n\n");

export function AttendMediaPartnerSection() {
  return (
    <>
      <Hero
        image="Media-banner.webp"
        eyebrow="Media Partner"
        title={<>Cover where healthcare AI gets <span className="text-[#33B1BD]">approved, reimbursed and bought.</span></>}
        text="Dubai’s buyer-led executive forum bridging diagnostic AI validation, payer reimbursement and care-delivery deployment."
      >
        <ArrowButton href="/dubai/healthcare/media-enquiry/">Apply for Media Partnership</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Why <span className="text-[#0069B8]">partner</span></>}>
        <CardGrid items={mediaWhy} light />
      </Section>

      <Section title={<>Story <span className="text-[#33B1BD]">themes</span></>}>
        <TagList items={storyThemes} />
      </Section>

      <Section surface="light" title={<>Media <span className="text-[#0069B8]">kit</span></>}>
        <div className="grid gap-4">
          <CopyBlock label="Media descriptor" text={MEDIA_DESCRIPTOR} theme="light" />
          <CopyBlock label="Short description" text={MEDIA_SHORT} theme="light" />
          <CopyBlock label="Press background" text={MEDIA_PRESS} theme="light" expandable />
        </div>
      </Section>

      <EnquiryBand heading="Become a media partner." button="Apply for Media Partnership" href="/dubai/healthcare/media-enquiry/" />
      <StandardClosingBand />
    </>
  );
}

/* ---------- Association & Ecosystem Partner ---------- */

const associationTypes = [
  "Medical societies",
  "Lab and IVD associations",
  "Genomics bodies",
  "Nursing bodies",
  "Digital health councils",
  "Hospital federations",
  "Payer associations",
  "Health-tech networks",
];

const associationBenefits: CardItem[] = [
  { title: "Member Delegate Passes", text: "Senior members can apply through you, subject to vetting." },
  { title: "Speaker nominations", text: "Put members with live results on stage." },
  { title: "Visibility", text: "Your logo as an official association partner." },
  { title: "Post-event insights", text: "Takeaways to share with your members." },
];

const ecosystemIncludes = [
  "Partner recognition",
  "A dedicated table in the Partner Lounge, both days",
  "A nominated speaker, subject to availability",
  "Executive VIP and breakfast passes",
];

export function AttendAssociationPartnerSection() {
  return (
    <>
      <Hero
        image="Association-banner.webp"
        eyebrow="Association & Ecosystem Partners"
        title={<>Bring your members and your mandate <span className="text-[#33B1BD]">into the room.</span></>}
        text="We work with associations, health authorities and public institutions across the GCC to put their members in front of the regulators, payers and hospital groups shaping healthcare AI."
      >
        <ArrowButton href="/dubai/healthcare/association-enquiry/">Apply for Association Partnership</ArrowButton>
        <ArrowButton href="/dubai/healthcare/association-enquiry/" variant="outline">Enquire about the Ecosystem Partner Table</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Association <span className="text-[#0069B8]">partners</span></>} intro="Who we partner with">
        <TagList items={associationTypes} light />
        <div className="mt-10">
          <CardGrid items={associationBenefits} cols={4} light />
        </div>
      </Section>

      <Section id="ecosystem" title={<>Ecosystem &amp; Alliance <span className="text-[#33B1BD]">Partner Table</span></>}>
        <div className="grid gap-8 p-8 border border-[#009EAD]/55 rounded-[10px] bg-[#002A4A]/50 max-sm:p-5">
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">What it is</p>
            <p className="m-0 max-w-[860px] text-[#CCE1F1] text-[17px] leading-[1.65]">
              A partnership for public-sector and institutional organisations. No stage time is sold.
            </p>
          </div>
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Who it is for</p>
            <p className="m-0 max-w-[860px] text-[#CCE1F1] text-[17px] leading-[1.65]">
              Health authorities, public hospital groups, payers, universities, free zones and government delegations
            </p>
          </div>
          <div>
            <p className="m-0 mb-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Includes</p>
            <CheckList items={ecosystemIncludes} />
          </div>
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Availability</p>
            <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">Six tables.</p>
          </div>
        </div>
      </Section>

      <EnquiryBand heading="Partner with us." button="Apply for Association Partnership" href="/dubai/healthcare/association-enquiry/" />
      <StandardClosingBand />
    </>
  );
}

export default function AttendPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" subNavItems={attendSubNav} activeSubNavItem="Overview" />
      <AttendOverviewSection />
      <FooterSection />
    </main>
  );
}