"use client";

import Link from "next/link";
import { Header } from "../components/sections/Header";
import { FooterSection } from "../components/sections/FooterSection";
import HubspotForm from "../components/HubspotForm";

export default function SpeakerEnquiryPage() {
  return (
    <main className="relative min-h-screen bg-[#08121E] text-white font-display overflow-x-clip">
      <Header activeItem="Agenda" />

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
              <span className="text-[#F15928] font-sans text-[11px] font-extrabold uppercase tracking-[0.25em] mb-3">
                Call for speakers · Dubai 2027
              </span>
              <h1 className="m-0 text-white font-bold text-[clamp(28px,4vw,42px)] leading-tight tracking-[-0.01em] mb-4">
                Apply to speak.
              </h1>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-relaxed mb-9">
                Share the deployment you would present, the day it fits and the format that suits it. Every session must state the problem, the regulatory and deployment status, the supplier's role and the measurable result.
              </p>

              <HubspotForm portalId="2953901" formId="93555166-fc6e-4d46-a81f-faf27cc15b2a" region="na1" />

              <p className="m-0 mt-6 text-[#F7F9FC]/65 text-[13px] leading-relaxed">
                We process your data under the UAE Personal Data Protection Law (PDPL). You can withdraw consent at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}