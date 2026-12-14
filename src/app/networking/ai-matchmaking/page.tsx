import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { StandardClosingBand } from "../../components/sections/CTASection";
import { FooterSection } from "../../components/sections/FooterSection";
import { AIMatchmakingContent } from "./AIMatchmakingContent";

export const metadata: Metadata = {
  title: "AI Matchmaking | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description: "Meet the right people, every time. AI-assisted matchmaking and hosted introductions at World AI Show – Healthcare & Diagnostics, Dubai, 2–3 June 2027.",
};

const subNav = ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"];

export default function AIMatchmakingPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Networking" subNavItems={subNav} activeSubNavItem="AI Matchmaking" />
      <AIMatchmakingContent />
      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}
