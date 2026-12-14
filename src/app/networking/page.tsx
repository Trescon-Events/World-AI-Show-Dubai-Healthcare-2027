import type { Metadata } from "next";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import { StandardClosingBand } from "../components/sections/CTASection";
import { FocusSectors } from "./FocusSectors";
import { PageHero, HeroButtons, Section, CardGrid } from "./NetworkingShared";

export const metadata: Metadata = {
  title: "Networking | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Hosted introductions at the stands, eight closed-door roundtables, VIP breakfasts and live demos. Meet named hospital, lab and payer buyers in Dubai on 2–3 June 2027.",
};

const subNav = ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"];

const stats = [
  ["300+", "Decision-makers across two days"],
  ["75–80%", "Targeted buyers"],
  ["8", "Closed-door roundtables, 15–25 buyers each"],
  ["6–10", "Hosted introductions per eligible sponsor"],
];

const formats = [
  { title: "Hosted introductions", desc: "There are no pre-scheduled meeting slots. Sponsors see the pre-qualified registration list in advance and choose who they want to meet; our team then introduces those named buyers in person at the sponsor's stand during the networking blocks and over lunch." },
  { title: "Closed-door roundtables", desc: "Four parallel roundtables each afternoon, 16:15 – 17:15, with 15–25 buyers each. Eight across the two days." },
  { title: "Closed-door VIP breakfasts", desc: "Day 1: a VIP breakfast for regulators and diagnostics leaders. Day 2: an operations breakfast for hospital, nursing and payer leaders. Both by invitation." },
  { title: "Live demos at the stands", desc: "Coffee, live demos and hosted introductions run together in the 11:05 – 11:45 networking block each day." },
  { title: "Networking lunch", desc: "Open seating for everyone, 13:30 – 14:30, with hosted introductions continuing." },
];

const days = [
  { title: "Day 1 · Diagnostics", desc: "Diagnostics: approval, imaging, pathology and precision medicine. Meet chiefs of radiology and pathology, lab directors, genomics heads, regulators and payers." },
  { title: "Day 2 · Care delivery", desc: "Care delivery and clinical operations. Meet COOs, CMOs, CFOs, CNOs, CMIOs, digital health leads, payers and procurement." },
];

const roles = [
  "Hospital group CEO, COO and CFO",
  "Chief Medical Officer",
  "Chief Nursing Officer",
  "Chief of Radiology",
  "Chief of Pathology and Lab Director",
  "Head of Genomics and Precision Medicine",
  "CIO, CMIO and Chief AI or Data Officer",
  "Head of Procurement and Biomedical Engineering",
  "Payer CMO and Head of Claims",
  "Regulator and Medical Device & IVD Registration Lead",
  "Investor and Corporate Development Head",
];
const tools = [
  { title: "Attendee App", desc: "Your agenda, connections and introductions in one app.", href: "/dubai/healthcare/networking/attendee-app/" },
  { title: "AI Matchmaking", desc: "Suggested connections based on your role, day and pillar.", href: "/dubai/healthcare/networking/ai-matchmaking/" },
  { title: "Photo Gallery", desc: "Find your photos with AI face recognition.", href: "/dubai/healthcare/networking/photo-gallery/" },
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
        image="/dubai/healthcare/images/networking/networking-hero-bg.webp"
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

      <Section id="buying-unit" title={<>The buying <span className="text-[#33B1BD]">unit.</span></>}>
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

      <Section surface="light" id="before-the-day" title={<>Your network starts <span className="text-[#0069B8]">before 2 June.</span></>}>
        <p className="m-0 max-w-[760px] text-[#334A63] text-[18px] leading-relaxed">
          Approved delegates and sponsors get early access to the attendee app to plan their day, see who is attending and flag the people they want to be introduced to.
        </p>
      </Section>

      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}