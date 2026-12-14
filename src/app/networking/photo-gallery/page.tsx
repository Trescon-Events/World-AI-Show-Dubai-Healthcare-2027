import type { Metadata } from "next";
import { Header } from "../../components/sections/Header";
import { StandardClosingBand } from "../../components/sections/CTASection";
import { FooterSection } from "../../components/sections/FooterSection";
import { PhotoGalleryContent } from "./PhotoGalleryContent";

export const metadata: Metadata = {
  title: "Photo Gallery | World AI Show – Healthcare & Diagnostics | Dubai 2027",
  description: "Find your event photos instantly with AI face recognition. Photos from World AI Show – Healthcare & Diagnostics and the World AI Show series.",
};

const subNav = ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"];

export default function PhotoGalleryPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Networking" subNavItems={subNav} activeSubNavItem="Photo Gallery" />
      <PhotoGalleryContent />
      <StandardClosingBand />
      <FooterSection />
    </main>
  );
}
