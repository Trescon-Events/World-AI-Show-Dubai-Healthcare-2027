"use client";

import Link from "next/link";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import HubspotForm from "../components/HubspotForm";

export default function SponsorshipEnquiryPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" />

      <section className="relative z-10 page-hero-top pb-[96px] max-sm:pb-[64px]">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#F7F9FC]/65 hover:text-[#F15928] text-[15px] transition-colors duration-200"
            >
              <span className="font-mono">←</span> Back to Home
            </Link>
          </div>

          <div className="relative w-full mx-auto p-12 max-sm:p-6 rounded-[12px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_24px_64px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#0069B8]" />

            <div className="relative z-10 flex flex-col">
              <span className="text-[#F15928] font-sans text-[11px] font-bold uppercase tracking-[0.25em] mb-3">
                Sponsorship · Dubai 2027
              </span>
              <h1 className="m-0 text-white font-bold text-[26px] sm:text-[32px] lg:text-[38px] leading-[1.14] tracking-[-0.025em] text-balance mb-4">
                Meet the buyers who approve, reimburse and buy healthcare AI.
              </h1>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-relaxed mb-9">
                Tell us who you want to meet. We will send the prospectus.
              </p>

              <HubspotForm portalId="2953901" formId="df95eea7-9ada-4e00-b9b4-f5ff2f805a46" region="na1" />

              <p className="m-0 mt-6 text-[#F7F9FC]/65 text-[13px] leading-relaxed">
                We process your data under UAE PDPL. You can withdraw consent at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}