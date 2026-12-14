import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { FooterSection } from "../../components/sections/FooterSection";
import { AttendAssociationPartnerSection } from "../page";

export const metadata: Metadata = {
  title: "Association & Ecosystem Partners | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Partner with World AI Show – Healthcare & Diagnostics. Associations, health authorities, public hospital groups, payers and universities. Dubai, 2–3 June 2027.",
};

const subNav = ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"];

export default function AssociationPartnerPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" subNavItems={subNav} activeSubNavItem="Association & Ecosystem Partner" />
      <AttendAssociationPartnerSection />
      <FooterSection />
    </main>
  );
}
