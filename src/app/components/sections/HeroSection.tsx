"use client";

import { Button } from "../Shared";

export function HeroSection() {
  return (
    <section
      className="hero-bg relative min-h-[calc(100svh-72px)] flex items-center overflow-hidden max-sm:min-h-[600px]"
      id="home"
    >
      {/* Background Video Layer */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-100 brightness-[1.15] contrast-[1.06] z-0"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/dubai/healthcare/videos/wais-dubai-hero-banner.mp4" type="video/mp4" />
        <source src="/dubai/healthcare/videos/wais-mumbai-hero-banner.webm" type="video/webm" />
      </video>

      {/* Directional Readability Scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(96deg, rgba(8, 18, 30, 0.92) 0%, rgba(8, 18, 30, 0.78) 48%, rgba(8, 18, 30, 0.48) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero Content — Compact Above-the-Fold Executive Layout */}
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 relative z-10 mx-auto pt-[86px] pb-[40px] max-sm:pt-[84px] max-sm:pb-[36px] flex flex-col items-start text-left">
        {/* Large Co-Located Hero Logo Lockup */}
        <div data-aos="fade-down" data-aos-delay="20" className="mb-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/dubai/healthcare/logos/wais-27-healthcare_footer.svg"
            alt="World AI Show – Healthcare & Diagnostics | Co-located with Sovereign AI & Cloud"
            width={440}
            height={129}
            className="w-[min(430px,86vw)] h-auto object-contain object-left select-none"
          />
        </div>

        {/* Hero Title */}
        <h1
          data-aos="fade-up"
          data-aos-delay="90"
          className="max-w-[680px] m-0 text-white font-bold leading-[1.18] tracking-[-0.025em] text-[clamp(24px,2.75vw,38px)] mb-3"
        >
          Where healthcare AI gets{" "}
          <span className="text-[#33B1BD]">approved, reimbursed and bought.</span>
        </h1>

        {/* Sub-headline */}
        <p
          data-aos="fade-up"
          data-aos-delay="130"
          className="m-0 text-[#33B1BD] font-display text-[clamp(17px,1.7vw,22px)] font-semibold tracking-[-0.015em] mb-5"
        >
          One venue, two days, three decisions.
        </p>

        {/* Date & Location Strip (BRAND_GUIDELINES.md §3B) */}
        <div
          data-aos="fade-up"
          data-aos-delay="180"
          className="flex flex-wrap items-center gap-4 text-[#E5F0F8] font-sans text-[15px] sm:text-[16px] lg:text-[17px] leading-relaxed tabular-nums mb-7"
        >
          <span className="inline-flex items-center gap-2">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#33B1BD"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>2–3 June 2027</span>
          </span>

          <span className="w-px h-4 bg-white/25" aria-hidden="true" />

          <span className="inline-flex items-center gap-2">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#33B1BD"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Dubai, UAE</span>
          </span>
        </div>

        {/* Hero CTA Actions (BRAND_GUIDELINES.md §5A: Primary Orange + Text Link CTA) */}
        <div
          data-aos="fade-up"
          data-aos-delay="230"
          className="flex flex-wrap items-center gap-7 max-sm:flex-col max-sm:items-start max-sm:gap-5"
        >
          <Button href="/dubai/healthcare/attend/delegate/" showArrow={true}>
            Apply for Delegate Pass
          </Button>
          <a
            href="/dubai/healthcare/sponsorship-enquiry/"
            className="group inline-flex items-center gap-2 pb-1.5 text-white text-[15px] sm:text-[16px] font-semibold leading-none border-b-[1.5px] border-white/80 hover:text-[#66C5CE] hover:border-[#66C5CE] transition-colors duration-200 whitespace-nowrap"
          >
            <span>Enquire for Sponsorship</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 bb-btn-arrow"
              aria-hidden="true"
            >
              <path d="M3.33334 8H12.6667" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8.66666 4L12.6667 8L8.66666 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom Signature Hairline */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #0069B8, rgba(0,158,173,0.65), transparent)" }}
        aria-hidden="true"
      />
    </section>
  );
}
