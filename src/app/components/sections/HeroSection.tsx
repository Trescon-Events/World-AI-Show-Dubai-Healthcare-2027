"use client";

import { Button, GradientText } from "../Shared";

const metaChips = [
  "Wed 2 – Thu 3 June 2027",
  "08:30 – 17:15 each day",
  "Dubai, UAE · Venue TBC",
  "2-Day Executive Summit",
];

export function HeroSection() {
  return (
    <section
      className="hero-bg relative min-h-[820px] grid place-items-center overflow-hidden max-[980px]:min-h-[760px] max-sm:min-h-[700px]"
      id="home"
    >
      {/* Background Video Layer */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-100 brightness-[1.2] contrast-[1.06] z-0"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source src="/dubai/healthcare/videos/wais-dubai-hero-banner.mp4" type="video/mp4" />
        <source src="/dubai/healthcare/videos/wais-mumbai-hero-banner.webm" type="video/webm" />
      </video>

      {/* Dark-Blue Readability Scrim */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(96deg, rgba(8, 18, 30, 0.90) 0%, rgba(8, 18, 30, 0.72) 55%, rgba(8, 18, 30, 0.56) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero Content (Left-Aligned per Doc 01 S1) */}
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  relative z-10 mx-auto pt-[165px] lg:pt-[180px] pb-20 max-sm:pt-[124px] max-sm:pb-14 flex flex-col items-start text-left">
        {/* Kicker */}
        <span
          data-aos="fade-down"
          data-aos-delay="30"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[4px] border border-[#009EAD]/45 bg-[#002A4A]/85 text-[#33B1BD] font-sans text-[11.5px] uppercase tracking-[0.14em] font-bold mb-4"
        >
          World AI Show Industry Series · Healthcare &amp; Diagnostics
        </span>

        {/* Event Lockup Sub-label */}
        <p
          data-aos="fade-down"
          data-aos-delay="60"
          className="m-0 text-white/95 font-sans text-[13.5px] sm:text-[15.5px] uppercase tracking-[0.14em] font-bold mb-4"
        >
          World AI Show | Healthcare &amp; Diagnostics | Dubai 2027
        </p>

        {/* Hero Title */}
        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="max-w-[920px] m-0 text-white font-bold leading-[1.06] tracking-[-0.02em] text-[clamp(34px,4.8vw,62px)] mb-4"
        >
          Where healthcare AI gets{" "}
          <GradientText>approved, reimbursed and bought.</GradientText>
        </h1>

        {/* Sub-headline */}
        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className="m-0 text-[#66C5CE] font-display text-[clamp(18px,2.2vw,24px)] font-bold tracking-[-0.01em] mb-4"
        >
          One venue, two days, three decisions.
        </p>

        {/* Standfirst */}
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="max-w-[780px] m-0 text-[#CCE1F1] text-[clamp(15.5px,1.4vw,18px)] font-normal leading-[1.65] mb-7"
        >
          World AI Show – Healthcare &amp; Diagnostics is the two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. Convening 300+ decision-makers from hospital groups, laboratories, payers and regulators on 2–3 June 2027 in Dubai. Event by Trescon.
        </p>

        {/* Meta Chips */}
        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="flex flex-wrap items-center gap-2.5 mb-9"
        >
          {metaChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center px-3.5 py-2 rounded-[4px] border border-[#0069B8]/40 bg-[#002A4A]/90 text-white font-mono text-[12px] font-semibold tracking-[0.6px]"
            >
              {chip}
            </span>
          ))}
        </div>

        <p className="m-0 -mt-5 mb-9 text-[#CCE1F1] font-mono text-[12.5px] font-semibold tracking-[0.6px]">Co-located with World AI Show – Sovereign AI &amp; Cloud</p>

        {/* Hero CTA Actions */}
        <div
          data-aos="fade-up"
          data-aos-delay="320"
          className="flex flex-wrap gap-3.5 max-sm:flex-col max-sm:w-full max-sm:max-w-[340px]"
        >
          <Button href="/dubai/healthcare/attend/delegate/" showArrow={true}>
            Apply for Delegate Pass
          </Button>
          <Button href="/dubai/healthcare/sponsorship-enquiry/" variant="outline" showArrow={true}>
            Enquire for Sponsorship
          </Button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #0069B8, rgba(0,158,173,0.65), transparent)" }} aria-hidden="true" />
    </section>
  );
}
