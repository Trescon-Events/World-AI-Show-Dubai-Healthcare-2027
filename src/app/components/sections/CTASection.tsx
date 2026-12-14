"use client";

export function StandardClosingBand() {
  return (
    <section className="relative py-9 sm:py-11 lg:py-12 bg-[#08121E] border-t border-[#0069B8]/35 overflow-visible" id="cta">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="bb-tri-bar relative p-12 px-14 max-sm:p-8 rounded-[12px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_24px_64px_rgba(0,0,0,0.45)] text-center overflow-hidden">
          <h2 className="m-0 font-bold text-white leading-[1.08] tracking-[-0.02em] text-[clamp(28px,4vw,46px)] max-w-[880px] mx-auto">
            Be in the room where healthcare AI gets{" "}
            <span className="text-[#33B1BD]">approved, reimbursed and bought.</span>
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-4 mt-8 max-sm:flex-col max-sm:w-full">
            <a
              href="/dubai/healthcare/attend/delegate/"
              className="bb-btn-primary max-sm:w-full"
            >
              Apply for Delegate Pass
              <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
            </a>
            <a
              href="/dubai/healthcare/sponsorship-enquiry/"
              className="bb-btn-outline-dark max-sm:w-full"
            >
              Enquire for Sponsorship
              <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
            </a>
          </div>

          <div className="w-full h-[1px] bg-[#0069B8]/30 my-8" />

          <p className="m-0 font-sans text-[13px] font-semibold tracking-[0.12em] text-[#CCE1F1] uppercase">
            2–3 June 2027 · Dubai, UAE · 2-Day Executive Summit · Co-located with World AI Show – Sovereign AI &amp; Cloud · Event by Trescon
          </p>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return <StandardClosingBand />;
}
