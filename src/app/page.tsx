import type { Metadata } from "next";
import { Header } from "./components/sections/Header";
import { HeroSection } from "./components/sections/HeroSection";
import { StatsSection } from "./components/sections/StatsSection";
import { EcosystemSectionDemo as EcosystemSection } from "./components/sections/EcosystemSectionDemo";
import { WhyDubaiSection } from "./components/sections/WhyDubaiSection";
import { TwoDaysSection } from "./components/sections/TwoDaysSection";
import { ThreeDecisionsSection } from "./components/sections/ThreeDecisionsSection";
import { AgendaSection } from "./components/sections/AgendaSection";
import { SpeakersSection } from "./components/sections/SpeakersSection";
import { NetworkingSection } from "./components/sections/NetworkingSection";
import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { SponsorsSection } from "./components/sections/SponsorsSection";
import { FAQSection } from "./components/sections/FAQSection";
import { OrganizerSection } from "./components/sections/OrganizerSection";
import { CTASection } from "./components/sections/CTASection";
import { FooterSection } from "./components/sections/FooterSection";

export const metadata: Metadata = {
  title: "World AI Show – Healthcare & Diagnostics | Dubai · 2–3 June 2027",
  description:
    "The two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. Day 1: diagnostics. Day 2: care delivery. 2–3 June 2027.",
};

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen overflow-x-clip bg-[#08121E]">
      <Header />
      <HeroSection />
      <StatsSection />
      <EcosystemSection />
      <TwoDaysSection />
      <ThreeDecisionsSection surface="light" />
      <WhyDubaiSection />
      <AgendaSection />
      <SpeakersSection />
      <NetworkingSection />
      <TestimonialsSection />
      <SponsorsSection />
      <FAQSection />
      <OrganizerSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
