import type { Metadata } from "next";
import { Header } from "../components/sections/Header";
import { PartnersHero } from "./PartnersHero";
import { SponsorsGrid } from "./SponsorsGrid";
import { PartnerShowcase } from "./PartnerShowcase";
import { SponsorBenefitsList, PartnersEnquiryBand } from "./SponsorBenefitsList";
import { FooterSection } from "../components/sections/FooterSection";

export const metadata: Metadata = {
  title: "Partners & Sponsors | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description:
    "Sponsors, exhibitors, ecosystem, media and association partners of World AI Show – Healthcare & Diagnostics, Dubai, 2–3 June 2027.",
};

export default function PartnersPage() {
  return (
    <main className="page-partners relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Partner" />
      <PartnersHero />
      <PartnerShowcase />
      <SponsorBenefitsList />
      <SponsorsGrid />
      <PartnersEnquiryBand />
      <FooterSection />
    </main>
  );
}
