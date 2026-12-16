import type { Metadata } from "next";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import { StandardClosingBand } from "../components/sections/CTASection";
import { FocusSectors } from "./FocusSectors";
import { PageHero, HeroButtons, Section, CardGrid } from "./NetworkingShared";

export const metadata: Metadata = {
  title: "Networking | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Hosted introductions at the stands, eight closed-door roundtables, VIP breakfasts and live demos. Meet hospital, lab and payer buyers in Dubai, 2–3 June 2027.",
};

const subNav = ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"];

const stats = [
  ["300+", "Decision-makers"],
  ["75–80%", "Buyers"],
  ["8", "Roundtables"],
  ["6–10", "Introductions per sponsor"],
];

const formats = [
  { title: "Hosted introductions", desc: "No pre-booked slots. Sponsors choose from the pre-qualified list, and our team introduces those buyers in person at the stand during networking and lunch." },
  { title: "Closed-door roundtables", desc: "Four each afternoon, 16:15 – 17:15, 15–25 buyers each. Eight across two days." },
  { title: "VIP breakfasts", desc: "Day 1 for regulators and diagnostics leaders; Day 2 for hospital, nursing and payer leaders." },
  { title: "Live demos", desc: "At the stands in the 11:05 networking block each day." },
  { title: "Networking lunch", desc: "Open seating, 13:30 – 14:30, with introductions continuing." },
];

const days = [
  { title: "Day 1 · Diagnostics", desc: "Meet radiology and pathology chiefs, lab directors, genomics heads, regulators and payers." },
  { title: "Day 2 · Care delivery", desc: "Meet COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers and procurement." },
];

const roles = [
  "Hospital CEO, COO, CFO",
  "CMO",
  "CNO",
  "Radiology chief",
  "Pathology chief and lab director",
  "Genomics head",
  "CIO and CMIO",
  "Procurement head",
  "Payer CMO",
  "Regulator",
  "Investor",
];
const tools = [
  { title: "Attendee App", desc: "Agenda and contacts in one place", href: "/dubai/healthcare/networking/attendee-app/" },
  { title: "AI Matchmaking", desc: "Suggested connections", href: "/dubai/healthcare/networking/ai-matchmaking/" },
  { title: "Photo Gallery", desc: "Find your photos", href: "/dubai/healthcare/networking/photo-gallery/" },
];

export default function NetworkingPage() {
  return (
    <main className="page-networking relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Networking" subNavItems={subNav} activeSubNavItem="Overview" />

      <PageHero
        eyebrow="Networking"
        title={
          <>
            Where named buyers meet <span className="text-[#33B1BD]">the right solutions.</span>
          </>
        }
        standfirst="Every day is built for meetings: hosted introductions at the stands, closed-door roundtables, a VIP breakfast each morning and live demos in every networking block."
        image="/dubai/healthcare/images/wais-dubai/networking-overview-hero.jpg"
      >
        <HeroButtons />
      </PageHero>

      <section className="relative py-10 sm:py-12 lg:py-14 bg-[#E5F0F8] border-y border-[#CCE1F1]">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 grid grid-cols-4 gap-6 max-[980px]:grid-cols-2">
          {stats.map(([v, l]) => (
            <div key={l} className="p-6 rounded-[8px] border border-[#CCE1F1] bg-white shadow-[0_8px_24px_rgba(8,18,30,0.04)]">
              <div className="font-bold text-[#0069B8] text-[clamp(34px,4vw,48px)] leading-none tabular-nums">{v}</div>
              <div className="mt-2 text-[#334A63] text-[15px]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <Section id="formats" title={<>Networking <span className="text-[#33B1BD]">formats.</span></>}>
        <CardGrid items={formats} />
      </Section>

      <Section surface="light" id="two-days" title={<>Two days, <span className="text-[#0069B8]">two networks.</span></>}>
        <CardGrid items={days} cols={2} light />
      </Section>

      <Section id="buying-unit" title={<>Who you will <span className="text-[#33B1BD]">meet.</span></>}>
        <div className="flex flex-wrap gap-3">
          {roles.map((r) => (
            <span key={r} className="px-5 py-2.5 rounded-[4px] border border-[#0069B8]/40 bg-[#002A4A]/50 text-[#F7F9FC] text-[15px] font-semibold">
              {r}
            </span>
          ))}
        </div>
      </Section>

      <Section surface="white" id="segments" title={<>Segments <span className="text-[#0069B8]">represented.</span></>}>
        <FocusSectors light />
      </Section>

      <Section id="tools" title={<>Networking <span className="text-[#33B1BD]">tools.</span></>}>
        <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-1">
          {tools.map((t) => (
            <a key={t.title} href={t.href} className="group block rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7 hover:border-[#009EAD] transition-colors">
              <h3 className="m-0 mb-3 text-white font-bold text-[22px] group-hover:text-[#33B1BD]">{t.title}</h3>
              <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">{t.desc}</p>
              <span className="inline-block mt-5 text-[#33B1BD] font-mono text-[13px] font-bold">Explore →</span>
            </a>
          ))}
        </div>
      </Section>

      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}