"use client";

import { Button } from "../Shared";

const metaChips = [
  "Wed 2 – Thu 3 June 2027",
  "08:30 – 17:15",
  "Dubai, UAE · Venue TBC",
];

export function HeroSection() {
  return (
    <section
      className="hero-bg relative min-h-[100svh] flex items-center overflow-hidden max-sm:min-h-[680px]"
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
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 relative z-10 mx-auto pt-[86px] pb-[76px] max-sm:pt-[84px] max-sm:pb-[64px] flex flex-col items-start text-left">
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

        {/* Kicker Badge */}
        <span
          data-aos="fade-down"
          data-aos-delay="50"
          className="inline-flex items-center px-3 py-1 rounded-[4px] border border-[#009EAD]/45 bg-[#002A4A]/65 text-[#33B1BD] font-sans text-[10.5px] uppercase tracking-[0.14em] font-bold mb-4"
        >
          World AI Show Industry Series · Healthcare &amp; Diagnostics
        </span>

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

        {/* Meta Chips */}
        <div
          data-aos="fade-up"
          data-aos-delay="210"
          className="flex flex-wrap items-center gap-2.5 mb-6"
        >
          {metaChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border border-[#0069B8]/40 bg-[#002A4A]/70 text-[#F7F9FC] font-sans text-[12.5px] font-semibold tracking-[0.2px] tabular-nums"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#33B1BD] shrink-0" aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>

        {/* Hero CTA Actions */}
        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="flex flex-wrap gap-3.5 max-sm:flex-col max-sm:w-full max-sm:max-w-[340px]"
        >
          <Button href="/dubai/healthcare/attend/delegate/" showArrow={false}>
            Apply for Delegate Pass
          </Button>
          <Button href="/dubai/healthcare/sponsorship-enquiry/" variant="outline" showArrow={false}>
            Enquire for Sponsorship
          </Button>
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
