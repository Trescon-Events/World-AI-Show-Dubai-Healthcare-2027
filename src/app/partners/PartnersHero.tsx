"use client";

export function PartnersHero() {
  return (
    <section
      id="overview"
      className="relative min-h-[460px] flex items-center page-hero-top pb-[64px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat after:absolute after:inset-x-0 after:bottom-0 after:h-20 after:bg-gradient-to-t after:from-[#08121E] after:to-transparent after:z-0 max-sm:min-h-[380px] max-sm:pb-[48px]"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(8, 18, 30, 0.94) 0%, rgba(8, 18, 30, 0.68) 46%, rgba(8, 18, 30, 0.16) 100%), url("/dubai/healthcare/images/sponsors/Partners-logo-banner.webp")',
      }}
    >
      <div className="relative z-10 w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
        <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
          Partner with <span className="text-[#33B1BD]">World AI Show – Healthcare &amp; Diagnostics.</span>
        </h1>
        <p className="max-w-[740px] mt-4 mb-0 text-[#CCE1F1] text-[16px] sm:text-[17.5px] leading-[1.6]">
          Seven packages, from Start-up Pods to Headline, built around hosted introductions with named buyers, stage roles and stands from 4 sqm to 18 sqm that run both days.
        </p>
        <div className="mt-8">
          <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-primary">
            Enquire for Sponsorship
            <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
