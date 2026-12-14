import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FooterSection } from "../components/sections/FooterSection";
import { Header } from "../components/sections/Header";
import { StandardClosingBand } from "../components/sections/CTASection";
import { healthcareFaqs } from "../components/sections/FAQSection";
import { AttendStats } from "./AttendStats";
import { AttendFaq } from "./AttendFaq";
import { CopyBlock } from "./CopyBlock";
import { DelegateApplicationForm } from "./DelegateApplicationForm";

export const metadata: Metadata = {
  title: "Attend | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Two ways into the room: a complimentary Delegate Pass for qualified hospital, lab, payer and regulator leaders, or a paid Business Pass for solution providers. Dubai, 2–3 June 2027.",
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
  light = true,
}: {
  heading: string;
  text?: string;
  button: string;
  href: string;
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
        </div>
      </div>
    </section>
  );
}

/* ---------- Overview ---------- */

const whyAttend: CardItem[] = [
  { title: "Evidence from live deployments", text: "Every clinical session states the problem, the regulatory and deployment status, the supplier's role and the measurable result. A pilot is called a pilot." },
  { title: "The people who sign off", text: "Regulators, payers and hospital group leaders in one room, setting out what they will approve, cover and buy." },
  { title: "Closed-door access", text: "Eight closed-door roundtables across two days, 15–25 buyers each, and a VIP breakfast each morning by invitation." },
];

const roomSegments: { name: string; share: number; titles: string }[] = [
  { name: "Imaging and radiology", share: 13, titles: "Chief of Radiology, Imaging Director, Breast Imaging Lead, PACS or Radiology IT Lead, Teleradiology Head, Medical Physicist" },
  { name: "Pathology and laboratories", share: 12, titles: "Chief of Pathology, Lab Director, Histopathology and Cytopathology Head, Microbiology Head, Molecular Lab Head, LIS Manager" },
  { name: "Hospital executives", share: 11, titles: "CEO or Managing Director, CMO, COO, CFO, Chief Strategy or Innovation Officer, Chief Quality and Patient Safety Officer, Head of Revenue Cycle" },
  { name: "Digital, data and IT leaders", share: 10, titles: "CIO, CTO, CMIO, Chief AI or Data Officer, Head of Digital Health, EHR or Integration Lead, CISO" },
  { name: "Procurement and biomedical engineering", share: 9, titles: "Head of Procurement, Category Manager, GPO or Central Purchasing Lead, Biomedical Engineering Head, Contracts and Tenders Manager" },
  { name: "Independent chains and polyclinics", share: 9, titles: "Owner or Founder, Group CEO, Medical Director, COO, Head of Diagnostics, Group IT Head" },
  { name: "Clinical service heads", share: 8, titles: "Heads of Oncology, Cardiology, Neurology and Stroke, Ophthalmology, Orthopaedics and MSK, Pulmonology, Breast Surgery" },
  { name: "Payers and regulators", share: 8, titles: "Payer CMO, Head of Claims and Medical Management, Utilisation Management Head, Head of Analytics or Actuarial, Regulatory Affairs Head, Medical Device and IVD Registration Lead" },
  { name: "Genomics and precision medicine", share: 7, titles: "Head of Genomics, Director of Precision Medicine, Clinical Geneticist, Bioinformatics Head, Pharmacogenomics Lead, Biobank Director" },
  { name: "Nursing, workforce and clinical operations", share: 6, titles: "Chief Nursing Officer, Director of Clinical Operations, Head of Workforce Planning, Head of Patient Experience" },
  { name: "Government health bodies", share: 4, titles: "Health Authority Head, Screening Programme Director, Digital Health or eHealth Director, Public Health Programme Lead" },
  { name: "Investors and corporate development", share: 3, titles: "Investment Principal or Partner, Venture Lead, Corporate Development Head, Innovation Hub Lead" },
];

function RoomComposition() {
  return (
    <div className="p-6 border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50 max-sm:p-4">
      {roomSegments.map((s) => (
        <details key={s.name} className="group border-b border-[#0069B8]/25 last:border-b-0">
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
  { label: "Who is in the room", d1: "Chiefs of radiology and pathology, lab directors, genomics heads, regulators, payers", d2: "COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers, procurement" },
  { label: "What a session answers", d1: "Is it approved, is it validated here, will it be paid for?", d2: "Does it work in the workflow, what did it change, what does it cost to run?" },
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
            <th className="px-5 py-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Day 1 · Wednesday 2 June</th>
            <th className="px-5 py-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Day 2 · Thursday 3 June</th>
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
            World AI Show – Healthcare &amp; Diagnostics is a two-day Dubai executive summit bringing 300+ decision-makers—hospital group executives, diagnostics and laboratory directors, payers, regulators and investors—into one curated room, with 75–80% of the room targeted as buyers and every sponsor matched to them in advance.
          </p>
          <p className="m-0">
            Day 1 is the diagnostics day: regulatory approval, imaging AI validated on GCC data, digital pathology and lab economics, precision medicine, and the payer evidence that makes diagnostic AI bankable. Day 2 is care delivery and clinical operations: ambient documentation, population health, claims and revenue cycle, virtual care, mental health, workforce and enterprise procurement. Organised by Trescon as part of the World AI Show Industry Series, co-located with World AI Show – Sovereign AI &amp; Cloud.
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
          Projected share of buyers across the two days. Estimates until registration data replaces them. Vendors, speakers and hosts are not counted. Day 1 leans to radiology, pathology, genomics, regulators and payers; Day 2 to operations, nursing, finance, digital health and procurement.
        </p>
      </Section>

      <Section surface="light" id="two-ways" title={<>Two ways into <span className="text-[#0069B8]">the room</span></>} center>
        <div className="grid grid-cols-2 gap-6 max-[980px]:grid-cols-1">
          <div className="flex flex-col justify-between p-9 rounded-[10px] border border-[#F15928]/60 bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <div>
              <h3 className="m-0 mb-5 text-[#08121E] font-bold text-[25px] leading-[1.2]">Delegate Pass (Complimentary)</h3>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Who it is for</p>
              <p className="m-0 mb-5 text-[#334A63] text-[16px] leading-[1.6]">Hospital group CEOs, COOs, CMOs, CFOs and CNOs, chiefs of radiology and pathology, lab directors, genomics heads, CIOs and CMIOs, payer CMOs, heads of claims, procurement and biomedical heads, clinical service heads, and government health regulators.</p>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">How it works</p>
              <p className="m-0 mb-8 text-[#334A63] text-[16px] leading-[1.6]">Complimentary and by invitation. Every application is vetted against an active clinical, diagnostic, regulatory, reimbursement or procurement mandate.</p>
            </div>
            <div><ArrowButton href={DELEGATE_HREF}>Apply for Delegate Pass</ArrowButton></div>
          </div>
          <div className="flex flex-col justify-between p-9 rounded-[10px] border border-[#0069B8]/40 bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)]">
            <div>
              <h3 className="m-0 mb-5 text-[#08121E] font-bold text-[25px] leading-[1.2]">Business Pass (Paid)</h3>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Who it is for</p>
              <p className="m-0 mb-5 text-[#334A63] text-[16px] leading-[1.6]">Healthcare AI vendors, medical imaging and IVD providers, cloud hyperscalers, system integrators, consultancies and other commercial suppliers.</p>
              <p className="m-0 mb-1 text-[#0069B8] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">How it works</p>
              <p className="m-0 mb-8 text-[#334A63] text-[16px] leading-[1.6]">Paid commercial access with a strictly capped quota, to protect the buyer ratio. For a stand, stage role and hosted introductions, see sponsorship.</p>
            </div>
            <div><ArrowButton href={BUSINESS_PASS_HREF} variant="outline-light">Book a Business Pass</ArrowButton></div>
          </div>
        </div>
      </Section>

      <Section title={<>Other ways to <span className="text-[#33B1BD]">take part</span></>}>
        <div className="grid grid-cols-4 gap-4 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
          {[
            { t: "Sponsor & Exhibit", d: "Stands from 4 sqm to 18 sqm that run both days, stage roles and six to ten hosted introductions.", h: "/dubai/healthcare/attend/sponsor/" },
            { t: "Ecosystem & Alliance Partner Table", d: "For health authorities, public hospital groups, payers, universities and government delegations.", h: "/dubai/healthcare/attend/association-partner/#ecosystem" },
            { t: "Media Partner", d: "Coverage, interviews and content partnerships.", h: "/dubai/healthcare/attend/media-partner/" },
            { t: "Association Partner", d: "For medical, lab, genomics, nursing, payer and health-tech bodies.", h: "/dubai/healthcare/attend/association-partner/" },
          ].map((c) => (
            <a key={c.t} href={c.h} className="group block p-7 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 no-underline transition-all duration-300 hover:-translate-y-1 hover:border-[#009EAD]">
              <h3 className="m-0 mb-2.5 text-white font-bold text-[20px] group-hover:text-[#33B1BD] transition-colors">{c.t} <span aria-hidden="true">→</span></h3>
              <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">{c.d}</p>
            </a>
          ))}
        </div>
      </Section>

      <Section surface="white" title={<>Co-located <span className="text-[#0069B8]">event</span></>}>
        <p className="m-0 max-w-[900px] text-[#334A63] text-[17px] leading-[1.65]">
          World AI Show – Sovereign AI &amp; Cloud runs in a separate hall at the same venue on the same dates, with its own agenda, buyer list and ticket.
        </p>
        {/* TODO: link "World AI Show – Sovereign AI & Cloud" once the co-located event URL is confirmed. */}
      </Section>

      <Section title={<>Privacy</>}>
        <p className="m-0 max-w-[900px] text-[#CCE1F1] text-[17px] leading-[1.65]">
          Attendee contact data is shared only with your consent, under the UAE Personal Data Protection Law (PDPL). Consent choices are separate and optional on every registration form.
        </p>
      </Section>

      <Section surface="light" title={<>Frequently asked <span className="text-[#0069B8]">questions</span></>} center>
        <AttendFaq faqs={healthcareFaqs} theme="light" />
      </Section>

      <StandardClosingBand />
    </>
  );
}

/* ---------- Delegate Pass ---------- */

const eligibleRoles = [
  "Hospital group CEOs, COOs, CMOs, CFOs and CNOs",
  "Chiefs of radiology and pathology",
  "Lab directors and reference laboratory heads",
  "Heads of genomics and precision medicine",
  "CIOs and CMIOs",
  "Payer CMOs and heads of claims",
  "Procurement and biomedical engineering heads",
  "Clinical service heads (oncology, cardiology, neurology and stroke, and more)",
  "Government health regulators",
];

const passInclusions = [
  "The full programme for your day: government keynote, keynotes and fireside chats, buyer-led panels, case studies and 1:2 sessions.",
  "A seat at a closed-door roundtable (15–25 buyers each), subject to availability.",
  "Hosted introductions to solution providers you choose to meet, in person at their stands.",
  "Live demos and the Innovation Showcase.",
  "The networking lunch and coffee breaks.",
  "The attendee app, with your agenda and connections in one place.",
];

export function AttendDelegateSection() {
  return (
    <>
      <Hero
        image="Delegates-banner.webp"
        eyebrow="Delegate Pass · Complimentary"
        title={<>Your seat at the table where <span className="text-[#33B1BD]">healthcare AI gets decided.</span></>}
        text="The Delegate Pass is complimentary and by invitation for senior hospital, laboratory, genomics, nursing, operations, payer and regulatory leaders with an active mandate to approve, fund or deploy healthcare AI."
      >
        <ArrowButton href="#delegate-application">Apply for your Delegate Pass</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Choose your <span className="text-[#0069B8]">day</span></>}>
        <CardGrid
          cols={2}
          light
          items={[
            { title: "Day 1 · Wednesday 2 June", text: "Diagnostics: approval, imaging, pathology and precision medicine. For chiefs of radiology and pathology, lab directors, genomics heads, regulators and payers." },
            { title: "Day 2 · Thursday 3 June", text: "Care delivery and clinical operations. For COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers and procurement." },
          ]}
        />
        <p className="mt-6 mb-0 text-[#334A63] text-[16px] leading-[1.6]">
          Many hospital groups send different leaders on each day. Apply for the day that matches your role, or both.
        </p>
      </Section>

      <Section surface="white" title={<>Who it <span className="text-[#0069B8]">is for</span></>}>
        <CheckList items={eligibleRoles} cols={2} light />
      </Section>

      <Section title={<>What your pass <span className="text-[#33B1BD]">includes</span></>}>
        <CheckList items={passInclusions} />
      </Section>

      <Section surface="light" title={<>How qualification <span className="text-[#0069B8]">works</span></>}>
        <div className="grid grid-cols-3 gap-4 max-[980px]:grid-cols-1">
          {[
            { t: "1 · Apply", d: "Tell us your organisation, your role, the AI decisions you influence and the programmes you are responsible for." },
            { t: "2 · Review", d: "Each application is checked against an active clinical, diagnostic, regulatory, reimbursement or procurement mandate." },
            { t: "3 · Confirm", d: "Approved delegates receive their pass and early access to the attendee app." },
          ].map((s) => (
            <Card key={s.t} light item={{ title: s.t, text: s.d }} />
          ))}
        </div>
        <p className="mt-6 mb-0 text-[#334A63] text-[16px] leading-[1.6]">
          Selected regulators and hospital, operations and payer leaders will also be invited to the closed-door VIP breakfast on Day 1 or the closed-door operations breakfast on Day 2.
        </p>
      </Section>

      <Section id="delegate-application" title={<>Apply for your <span className="text-[#33B1BD]">Delegate Pass</span></>}>
        <DelegateApplicationForm />
      </Section>

      <Section surface="light" title={<>Not a <span className="text-[#0069B8]">buyer?</span></>}>
        <div className="p-8 border border-[#F15928]/50 rounded-[10px] bg-white shadow-[0_10px_28px_rgba(8,18,30,0.05)]">
          <p className="m-0 mb-7 max-w-[860px] text-[#334A63] text-[17px] leading-[1.65]">
            Solution providers, consultancies and other commercial suppliers are not eligible for a Delegate Pass. Book a Business Pass, or enquire about sponsorship for a stand, stage role and hosted introductions.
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
  { title: "Named buyers, not footfall", text: "Six to ten hosted business introductions depending on the package, made in person at your stand, with the pre-qualified registration list shared in advance so you choose who you meet." },
  { title: "Two distinct buyer rooms", text: "Day 1 is diagnostics leadership with regulators and payers; Day 2 is hospital operations, nursing, finance and digital. One stand runs both days." },
  { title: "Thought leadership with a buyer attached", text: "Every sponsored stage session is built around a named clinical or operational problem, or a real deployment." },
  { title: "Closed-door access", text: "Eight roundtables across the two days, 15–25 buyers each." },
  { title: "Content that lasts", text: "Onsite podcasts for the top packages, the post-event report, and the post-event attendee list with contact data, shared with attendee consent." },
];

const introSteps: CardItem[] = [
  { title: "1 · Choose", text: "You receive the pre-qualified registration list in advance and choose who you want to meet." },
  { title: "2 · We introduce", text: "Our team brings named buyers to your stand during the networking blocks and over lunch. There are no pre-scheduled meeting slots." },
  { title: "3 · Follow up", text: "You receive the post-event attendee list with contact data, shared with attendee consent." },
];

const packageHeaders = ["Package", "Stand (both days)", "Stage session", "Panel", "Roundtable", "Hosted intros", "VIP passes"];
const packages: string[][] = [
  ["Headline", "18 sqm", "Any one", "Seat", "Dedicated", "10", "10 + 10 for clients"],
  ["Platinum", "15 sqm", "Any one", "Moderation", "Dedicated", "8", "8 + 5 for clients"],
  ["Gold", "12 sqm", "Any one", "—", "—", "6", "5 + 2 for clients"],
  ["Silver", "9 sqm", "—", "Seat", "—", "6", "3"],
  ["Bronze", "9 sqm", "—", "—", "—", "6", "3"],
  ["Premium Exhibitor", "4 sqm", "—", "—", "—", "—", "3"],
  ["Start-up or Exhibitor Pod", "Pod", "—", "—", "—", "—", "2"],
];

const addOns: CardItem[] = [
  { title: "Roundtable Sponsor", text: "A dedicated 60-minute closed-door session with 15+ of your target buyers in attendance." },
  { title: "Lanyard sponsor", text: "All delegate lanyards branded with your company." },
  { title: "Badge sponsor", text: "All delegate badges branded with your company." },
  { title: "Delegate bag sponsor", text: "Delegate bags branded with your company." },
  { title: "Coffee break sponsor", text: "Coffee breaks branded with your company." },
  { title: "Lunch sponsor", text: "The networking lunch branded with your company." },
  { title: "Innovation elevator pitch", text: "A 5-minute pitch to the full room in the Innovation Showcase, one of five slots each day." },
  { title: "Digital boardroom: LinkedIn podcast stream", text: "Your onsite podcast streamed on LinkedIn as an online event at least two weeks after the summit, with all registrations shared afterwards. For packages that include the onsite podcast." },
];

const solutionCategories = [
  { pillar: "Detect", cats: "1. Imaging systems and enterprise imaging IT · 2. Acute and neuro triage AI · 3. Radiology AI, teleradiology and reporting · 4. Radiology AI orchestration and marketplaces · 5. Cancer screening AI (breast, lung) · 6. Cardiac and quantitative imaging AI · 7. MSK imaging AI and point-of-care ultrasound" },
  { pillar: "Diagnose", cats: "8. Digital pathology and pathology AI · 9. Core lab, haematology, microbiology and point-of-care diagnostics" },
  { pillar: "Personalise", cats: "10. Genomics and precision medicine" },
  { pillar: "Reimburse", cats: "11. Payer coverage, HTA and tariff systems · 12. Claims, revenue cycle and admin AI" },
  { pillar: "Deliver and Buy", cats: "13. Ambient documentation, decision support and GenAI agents · 14. Population health, predictive and monitoring · 15. Virtual care, digital front door and patient engagement · 16. Mental health and digital therapeutics · 17. Nursing, workforce and rostering AI · 18. Systems integration, EHR and interoperability · 19. Sovereign cloud, data centres and AI compute · 20. Healthcare cybersecurity" },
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

      <Section surface="white" title={<>The <span className="text-[#0069B8]">proposition</span></>}>
        <div className="grid gap-5 max-w-[960px] text-[#334A63] text-[17px] leading-[1.7]">
          <p className="m-0">Taking place on 2–3 June 2027 in Dubai, this two-day executive summit departs from crowded medical equipment exhibitions that sell generic footfall. Between 75 and 80 per cent of 300+ decision-makers are targeted as qualified buyers across imaging and radiology, pathology and laboratories, genomics, hospital C-suites, nursing and operations, procurement, payers and health regulators.</p>
          <p className="m-0">Day 1 reaches diagnostics leadership with regulators and payers. Day 2 reaches the chief operating, medical, financial and nursing officers who own the care pathway and its budgets. A two-day bundle reaches both.</p>
          <p className="m-0">Every eligible sponsor is matched in advance with named decision-makers through six to ten hosted business introductions at your stand, complemented by co-presented clinical case studies, eight closed-door roundtables, live product demonstrations and turnkey exhibition stands from 4 sqm to 18 sqm, running both days on a single stand fee.</p>
        </div>
      </Section>

      <Section title={<>Why <span className="text-[#33B1BD]">sponsor</span></>}>
        <CardGrid items={whySponsor} />
      </Section>

      <Section surface="light" title={<>How introductions <span className="text-[#0069B8]">work</span></>}>
        <CardGrid items={introSteps} light />
      </Section>

      <Section id="packages" title={<>Our <span className="text-[#33B1BD]">packages</span></>}>
        <div className="overflow-x-auto border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50">
          <table className="w-full min-w-[860px] border-collapse text-left">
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
          Every stand runs both days with no second-day fee. &lsquo;Stage session&rsquo; is one keynote, case study, fireside chat or 1:2 session. Stage roles are subject to availability. Full deliverables are in the Sponsorship Prospectus.
        </p>
        <p className="mt-3 mb-0 text-[#CCE1F1] text-[14px] leading-relaxed">
          Sponsors who fit both events can book a bundle across World AI Show – Healthcare &amp; Diagnostics and World AI Show – Sovereign AI &amp; Cloud. The same package ladder applies to both.
        </p>
      </Section>

      <Section surface="light" title={<>Add-<span className="text-[#0069B8]">ons</span></>} intro="Available with a Bronze package or above.">
        <CardGrid items={addOns} cols={4} light />
      </Section>

      <Section title={<>Start-up <span className="text-[#33B1BD]">Pods</span></>}>
        <div className="p-8 border border-[#009EAD]/55 rounded-[10px] bg-[#002A4A]/50">
          <h3 className="m-0 mb-3 text-white font-bold text-[24px]">For early-stage healthcare AI companies</h3>
          <p className="m-0 max-w-[860px] text-[#CCE1F1] text-[17px] leading-[1.65]">
            Start-up Pods are open to companies that are bootstrapped or pre-seed, incorporated on or after January 2024, with revenue under US$1 million.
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

      <Section title={<>Public-sector <span className="text-[#33B1BD]">organisations</span></>}>
        <p className="m-0 max-w-[900px] text-[#CCE1F1] text-[17px] leading-[1.65]">
          Health authorities, public hospital groups, payers and universities: see the{" "}
          <a className="text-[#33B1BD] underline" href="/dubai/healthcare/attend/association-partner/#ecosystem">Ecosystem &amp; Alliance Partner Table</a>.
        </p>
      </Section>

      <EnquiryBand
        heading="Put your solution in front of the buyers who decide."
        text="Tell us what you sell and who you want to meet. We will send the prospectus and suggest the right package."
        button="Enquire for Sponsorship"
        href={SPONSOR_ENQUIRY_HREF}
      />

      <StandardClosingBand />
    </>
  );
}

/* ---------- Media Partner ---------- */

const mediaWhy: CardItem[] = [
  { title: "Access to both days", text: "Media accreditation for the stage programme on Day 1 (diagnostics) and Day 2 (care delivery and clinical operations)." },
  { title: "Interviews", text: "Interview opportunities with speakers and hosted VIPs, arranged with the media team and subject to availability." },
  { title: "Stories with numbers", text: "Every clinical session states the problem, the regulatory and deployment status, the supplier's role and the measurable result." },
  { title: "Report launch", text: "The GCC Diagnostic AI Buyer Readiness Report 2027 is launched on stage on Day 1." },
  { title: "Visibility", text: "Your logo on the website and in event communications as an official media partner." },
  { title: "Media kit", text: "The official media kit: press background, speaker announcements and approved event descriptions." },
];

const storyThemes = [
  "Imaging AI validated on GCC data",
  "Digital pathology and lab economics",
  "Genomics in routine care",
  "SaMD and IVD approval",
  "Payer coverage, HTA and outcome-based payment",
  "Ambient documentation and clinical copilots",
  "Claims and revenue cycle AI",
  "Virtual care and the digital front door",
  "Workforce and rostering AI",
  "Enterprise AI procurement",
];

const MEDIA_DESCRIPTOR = "Dubai's buyer-led executive forum bridging diagnostic AI validation, payer reimbursement and care-delivery deployment.";
const MEDIA_SHORT =
  "World AI Show – Healthcare & Diagnostics is the two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. Convening 300+ decision-makers from hospital groups, laboratories, payers and regulators on 2–3 June 2027 in Dubai. Event by Trescon.";
const MEDIA_PRESS = [
  "Healthcare artificial intelligence across the Middle East has reached a commercial turning point. While algorithms continue to demonstrate diagnostic promise, hospital networks, reference laboratories and health insurers face decisive hurdles before scaling: software as a medical device authorisation on local GCC data, health technology assessment and payer reimbursement, and multi-site integration across imaging, laboratory and electronic health record infrastructures. Beyond diagnostics, the larger operational budgets—documentation, population health, claims, virtual care and workforce—face the same evidence problem with none of the regulatory clarity.",
  "World AI Show – Healthcare & Diagnostics is the two-day executive summit engineered to resolve those bottlenecks. Taking place on 2–3 June 2027 in Dubai, it convenes 300+ decision-makers including hospital group CEOs and chief medical, operating, financial and nursing officers, chiefs of radiology and pathology, genomics directors, health insurers and regulatory leaders.",
  "The two days address two different rooms. Day 1 covers the diagnostic pathway end to end, from federal authorisation through imaging and pathology AI to precision medicine and payer coverage. Day 2 covers care delivery and clinical operations, where AI meets the workflow: ambient documentation, predictive and population health, claims and revenue cycle, virtual care and the digital front door, mental health, workforce, and the enterprise procurement decisions that consolidate point solutions.",
  "Organised by Trescon, the team behind 48 editions of World AI Show across Asia-Pacific and the Middle East and North Africa, the summit departs from high-volume medical equipment expos in favour of buyer-led panels, co-presented clinical case studies and eight closed-door roundtables. Regulator stage time is never sold, no panel carries a sponsor majority, and every case study names the buyer, the supplier's role, the deployment status and the measurable result.",
].join("\n\n");

export function AttendMediaPartnerSection() {
  return (
    <>
      <Hero
        image="Media-banner.webp"
        eyebrow="Media Partner"
        title={<>Cover where healthcare AI gets <span className="text-[#33B1BD]">approved, reimbursed and bought.</span></>}
        text="Dubai's buyer-led executive forum bridging diagnostic AI validation, payer reimbursement and care-delivery deployment. Partner with us to bring the stories from both days to your readers."
      >
        <ArrowButton href="/dubai/healthcare/media-enquiry/">Apply for Media Partnership</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Why <span className="text-[#0069B8]">partner</span></>}>
        <CardGrid items={mediaWhy} light />
      </Section>

      <Section title={<>Story <span className="text-[#33B1BD]">themes</span></>}>
        <TagList items={storyThemes} />
      </Section>

      <Section surface="light" title={<>About the event <span className="text-[#0069B8]">(for media)</span></>}>
        <div className="grid gap-4">
          <CopyBlock label="Media descriptor" text={MEDIA_DESCRIPTOR} theme="light" />
          <CopyBlock label="Short description" text={MEDIA_SHORT} theme="light" />
          <CopyBlock label="Press background" text={MEDIA_PRESS} theme="light" />
        </div>
      </Section>

      <Section title={<>Who we <span className="text-[#33B1BD]">work with</span></>}>
        <p className="m-0 max-w-[900px] text-[#CCE1F1] text-[17px] leading-[1.65]">
          Healthcare, health-tech, AI and business publications, podcasts and newsletters across the GCC and internationally.
        </p>
      </Section>

      <EnquiryBand heading="Become a media partner." button="Apply for Media Partnership" href="/dubai/healthcare/media-enquiry/" />
      <StandardClosingBand />
    </>
  );
}

/* ---------- Association & Ecosystem Partner ---------- */

const associationTypes = [
  "Medical and specialty societies (radiology, pathology, oncology, cardiology)",
  "Laboratory and IVD associations",
  "Genomics and precision medicine bodies",
  "Nursing and clinical operations bodies",
  "Health informatics and digital health councils",
  "Hospital federations",
  "Health insurance and payer associations",
  "Health-tech, start-up and innovation networks",
];

const associationBenefits: CardItem[] = [
  { title: "Member delegate pathway", text: "Qualified senior members can apply for a complimentary Delegate Pass through your organisation, subject to the usual vetting." },
  { title: "Speaker and roundtable nominations", text: "Nominate members with live deployment evidence for panels, case studies and closed-door roundtables on either day." },
  { title: "Visibility", text: "Your logo on the website and in event communications as an official association partner." },
  { title: "Joint outreach", text: "Co-branded communications to your members and across Trescon's World AI Show network." },
  { title: "Insights after the event", text: "Key takeaways from the five pillars to share with your members." },
];

const ecosystemAudience = [
  "Health authorities and regulators",
  "Public hospital groups and health clusters",
  "Insurers and payers",
  "Medical universities and research institutes",
  "Free zones and investment agencies",
  "International government health delegations",
];

const ecosystemIncludes = [
  "Recognition as an Ecosystem or Alliance Partner",
  "A nominated speaker, subject to availability",
  "A dedicated table in the Partner Lounge across both days",
  "Partner Lounge branding and web app presence",
  "8 executive VIP passes and 2 VIP breakfast passes",
];

export function AttendAssociationPartnerSection() {
  return (
    <>
      <Hero
        image="Association-banner.webp"
        eyebrow="Association & Ecosystem Partners"
        title={<>Bring your members and your mandate <span className="text-[#33B1BD]">into the room.</span></>}
        text="We work with associations, health authorities and public institutions across the GCC to put their members and leaders in front of the regulators, payers and hospital groups shaping healthcare AI."
      >
        <ArrowButton href="/dubai/healthcare/association-enquiry/">Apply for Association Partnership</ArrowButton>
        <ArrowButton href="/dubai/healthcare/association-enquiry/" variant="outline">Enquire about the Ecosystem Partner Table</ArrowButton>
      </Hero>

      <Section surface="light" title={<>Association <span className="text-[#0069B8]">partners</span></>} intro="Who we partner with">
        <TagList items={associationTypes} light />
        <div className="mt-10">
          <CardGrid items={associationBenefits} light />
        </div>
      </Section>

      <Section id="ecosystem" title={<>Ecosystem &amp; Alliance <span className="text-[#33B1BD]">Partner Table</span></>}>
        <div className="grid gap-8 p-8 border border-[#009EAD]/55 rounded-[10px] bg-[#002A4A]/50 max-sm:p-5">
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">What it is</p>
            <p className="m-0 max-w-[860px] text-[#CCE1F1] text-[17px] leading-[1.65]">
              A partnership table for public-sector and institutional organisations. It is a partnership, not a sponsorship: no stage time is sold.
            </p>
          </div>
          <div>
            <p className="m-0 mb-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Who it is for</p>
            <CheckList items={ecosystemAudience} cols={2} />
          </div>
          <div>
            <p className="m-0 mb-4 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">What it includes</p>
            <CheckList items={ecosystemIncludes} />
          </div>
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Availability</p>
            <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">Six tables available.</p>
          </div>
          <div>
            <p className="m-0 mb-2 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">Logo use</p>
            <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65]">Partner logos are used only with written approval.</p>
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