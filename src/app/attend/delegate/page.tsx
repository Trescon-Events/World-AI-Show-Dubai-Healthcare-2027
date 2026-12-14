import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AttendDelegateSection } from "../page";

export const metadata: Metadata = {
  title: "Delegate Pass (Complimentary) | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Complimentary Delegate Pass for hospital, lab, genomics, nursing, operations, payer and regulatory leaders. By invitation and vetted against an active mandate. Dubai, 2–3 June 2027.",
};

const subNav = ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"];

export default function DelegatePage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" subNavItems={subNav} activeSubNavItem="Delegate Pass" />
      <AttendDelegateSection />
      <FooterSection />
    </main>
  );
}
