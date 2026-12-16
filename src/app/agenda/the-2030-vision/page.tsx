import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AgendaVision } from "../AgendaPage";
import { agendaSubNav } from "../subNav";

export const metadata: Metadata = {
  title: "Why Dubai, Why June 2027 | World AI Show – Healthcare & Diagnostics",
  description:
    "Why the UAE and why June 2027: matured clinical AI regulation, value-based insurance, national genomics and H2 procurement decisions.",
};

export default function VisionPage() {
  return (
    <main className="page-agenda relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" subNavItems={agendaSubNav} activeSubNavItem="Why Dubai, Why June" />
      <AgendaVision />
      <FooterSection />
    </main>
  );
}
