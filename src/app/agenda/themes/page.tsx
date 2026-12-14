import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AgendaThemes } from "../AgendaPage";
import { agendaSubNav } from "../subNav";

export const metadata: Metadata = {
  title: "The Five Pillars | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Detect, Diagnose, Personalise, Reimburse, and Deliver and Buy: the five pillars of World AI Show – Healthcare & Diagnostics, Dubai, 2–3 June 2027.",
};

export default function ThemesPage() {
  return (
    <main className="page-agenda relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" subNavItems={agendaSubNav} activeSubNavItem="Five Pillars" />
      <AgendaThemes />
      <FooterSection />
    </main>
  );
}
