import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AgendaLiveTimeline } from "../AgendaPage";
import { agendaSubNav } from "../subNav";

export const metadata: Metadata = {
  title: "Agenda · 2–3 June 2027 | World AI Show – Healthcare & Diagnostics | Dubai",
  description:
    "The full two-day agenda. Day 1: diagnostics, approval, imaging, pathology and precision medicine. Day 2: care delivery and clinical operations. 08:30 – 17:15 each day.",
};

export default function AgendaSessionsPage() {
  return (
    <main className="page-agenda relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" subNavItems={agendaSubNav} />
      <AgendaLiveTimeline />
      <FooterSection />
    </main>
  );
}
