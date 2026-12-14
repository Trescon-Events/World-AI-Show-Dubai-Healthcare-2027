import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AttendMediaPartnerSection } from "../page";

export const metadata: Metadata = {
  title: "Media Partners | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Partner with Dubai's buyer-led executive forum bridging diagnostic AI validation, payer reimbursement and care-delivery deployment. 2–3 June 2027.",
};

const subNav = ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"];

export default function MediaPartnerPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" subNavItems={subNav} activeSubNavItem="Media Partner" />
      <AttendMediaPartnerSection />
      <FooterSection />
    </main>
  );
}
