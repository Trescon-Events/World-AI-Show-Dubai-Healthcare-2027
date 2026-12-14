import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AttendSponsorSection } from "../page";

export const metadata: Metadata = {
  title: "Sponsor & Exhibit | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Meet named hospital, lab and payer buyers through six to ten hosted introductions, stage roles and turnkey stands from 4 sqm to 18 sqm that run both days. Dubai, 2–3 June 2027.",
};

const subNav = ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"];

export default function SponsorPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" subNavItems={subNav} activeSubNavItem="Sponsor & Exhibit" />
      <AttendSponsorSection />
      <FooterSection />
    </main>
  );
}
