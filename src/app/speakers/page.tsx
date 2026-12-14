import type { Metadata } from "next";
import { Header } from "../components/sections/Header";
import { SpeakersHero } from "./SpeakersHero";
import { SpeakersList } from "./SpeakersList";
import { SpeakerCallToStage } from "./SpeakerCallToStage";
import { SpeakersCTASection } from "./SpeakersCTASection";
import { FooterSection } from "../components/sections/FooterSection";

export const metadata: Metadata = {
  title: "Speakers | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Meet the hospital, lab, genomics, operations, payer and regulatory leaders speaking at World AI Show – Healthcare & Diagnostics, Dubai, 2–3 June 2027.",
};

export default function SpeakersPage() {
  return (
    <main className="page-speakers relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Speakers" />
      <SpeakersHero />
      <SpeakersList />
      <SpeakerCallToStage />
      <SpeakersCTASection />
      <FooterSection />
    </main>
  );
}
