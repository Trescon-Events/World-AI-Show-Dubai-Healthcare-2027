"use client";

import Link from "next/link";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import HubspotForm from "../components/HubspotForm";

export default function GeneralEnquiryPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Attend" />

      {/* Main Content Area */}
      <section className="relative z-10 page-hero-top pb-[96px] max-sm:pb-[64px]">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          {/* Back button */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#F7F9FC]/65 hover:text-[#F15928] text-[15px] transition-colors duration-200"
            >
              <span className="font-mono">←</span> Back to Home
            </Link>
          </div>

          {/* Premium Glass Form Card */}
          <div className="relative w-full mx-auto p-12 max-sm:p-6 rounded-[12px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_24px_64px_rgba(0,0,0,0.45)] overflow-hidden">
            {/* Top border highlight */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0069B8] via-[#009EAD] to-[#F15928]" />

            <div className="relative z-10 flex flex-col">
              <span className="text-[#F15928] font-sans text-[11px] font-extrabold uppercase tracking-[0.25em] mb-3">
                General &amp; Delegate Enquiry · Dubai 2027
              </span>
              <h1 className="m-0 text-white font-bold text-[clamp(28px,4vw,42px)] leading-tight tracking-[-0.01em] mb-4">
                General <span className="text-[#33B1BD]">Enquiry</span>
              </h1>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-relaxed mb-9">
                Have questions about Business Passes (executive access and commercial passes with strictly capped vendor quota) or attending World AI Show – Healthcare & Diagnostics (Wednesday 2 and Thursday 3 June 2027 · Dubai, UAE)? Complete the form below and our team will respond promptly.
              </p>

              {/* Hubspot Form Embedded Container */}
              <HubspotForm portalId="2953901" formId="06b75046-fe04-489d-a1f1-7d30348e6f87" region="na1" />
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
