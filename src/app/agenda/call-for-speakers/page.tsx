import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AgendaCallForSpeakers } from "../AgendaPage";
import { agendaSubNav } from "../subNav";

export const metadata: Metadata = {
  title: "Call for Speakers | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Speak at World AI Show – Healthcare & Diagnostics, 2–3 June 2027. We are looking for hospital, lab, genomics, nursing, operations, payer and regulatory leaders with live deployment evidence.",
};

export default function CallForSpeakersPage() {
  return (
    <main className="page-agenda relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" subNavItems={agendaSubNav} activeSubNavItem="Call for Speakers" />
      <AgendaCallForSpeakers />
      <FooterSection />
    </main>
  );
}
