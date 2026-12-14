import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { StandardClosingBand } from "../../components/sections/CTASection";
import { FooterSection } from "../../components/sections/FooterSection";
import { AttendeeAppContent } from "./AttendeeAppContent";

export const metadata: Metadata = {
  title: "Attendee App | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description: "Plan your day, see who is attending and exchange contacts in the official World AI Show – Healthcare & Diagnostics app. Powered by KonfHub.",
};

const subNav = ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"];

export default function AttendeeAppPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Networking" subNavItems={subNav} activeSubNavItem="Attendee App" />
      <AttendeeAppContent />
      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}
