"use client";

const whyDubaiCards = [
  {
    title: "Regulation has matured",
    desc: "Federal pathways for AI software and diagnostics, plus emirate clinical AI standards, are now in place.",
  },
  {
    title: "Payers want evidence",
    desc: "Value-based insurance is pushing payers and providers toward HTA evidence and tariff pathways.",
  },
  {
    title: "Health data stays in-country",
    desc: "UAE Federal Law No. 2 of 2019 requires patient health data to be hosted in the UAE.",
  },
  {
    title: "Timed for H2 buying",
    desc: "June closes Q2, when early-year announcements turn into second-half procurement decisions.",
  },
];

export function WhyDubaiSection() {
  return (
    <section
      className="bb-dark-backdrop relative py-12 sm:py-14 lg:py-16 border-t border-[#0069B8]/35"
      id="why-dubai"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Top 2-Column Split */}
        <div className="grid grid-cols-[1.05fr_0.95fr] gap-10 items-center mb-10 max-lg:grid-cols-1 max-lg:gap-8">
          {/* Left: Copy + CTA */}
          <div>
            <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-3">
              Why Dubai, Why June 2027
            </span>
            <h2
              data-aos="fade-up"
              className="m-0 font-bold text-white leading-[1.1] tracking-[-0.025em] text-[clamp(28px,3.6vw,44px)] mb-5"
            >
              The UAE has moved past pilots.{" "}
              <span className="text-[#33B1BD]">June is when budgets move.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="80"
              className="m-0 mb-7 text-[#CCE1F1] text-[16.5px] leading-[1.65] max-w-[560px]"
            >
              The UAE is now regulating, validating and deploying healthcare AI at national scale. Dubai is where regional hospital networks and payers sign enterprise contracts, and June is when they commit second-half budgets.
            </p>
            <a href="/dubai/healthcare/agenda/agenda/#day-1" className="bb-btn-primary">
              See the two-day agenda <span className="bb-btn-arrow">→</span>
            </a>
          </div>

          {/* Right: Media + Overlaid 2-Column Stat Boxes */}
          <div
            data-aos="fade-up"
            data-aos-delay="120"
            className="relative overflow-hidden rounded-[12px] border border-[#0069B8]/45 bg-[#002A4A]/60 shadow-[0_24px_60px_rgba(0,0,0,0.45)] min-h-[300px] sm:min-h-[330px] flex flex-col justify-end"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dubai/healthcare/images/wais-dubai/agenda-overview-hero.jpg"
              alt="Dubai Healthcare AI Summit"
              className="absolute inset-0 w-full h-full object-cover opacity-65"
              loading="lazy"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8, 18, 30, 0.20) 0%, rgba(8, 18, 30, 0.88) 72%, rgba(8, 18, 30, 0.96) 100%)",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-2 gap-4 p-5 sm:p-6 max-sm:grid-cols-1">
              <div className="p-4 rounded-[8px] border border-[#0069B8]/40 bg-[#08121E]/85 backdrop-blur-sm">
                <strong className="block text-[#F15928] font-display font-bold text-[26px] sm:text-[30px] leading-none tabular-nums mb-1.5">
                  USD 135B
                </strong>
                <span className="block text-[#CCE1F1] text-[13px] leading-snug">
                  GCC healthcare spending projected by 2027
                </span>
              </div>
              <div className="p-4 rounded-[8px] border border-[#0069B8]/40 bg-[#08121E]/85 backdrop-blur-sm">
                <strong className="block text-[#F15928] font-display font-bold text-[26px] sm:text-[30px] leading-none tabular-nums mb-1.5">
                  43% CAGR
                </strong>
                <span className="block text-[#CCE1F1] text-[13px] leading-snug">
                  MENA healthcare AI market growth
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Card Grid */}
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {whyDubaiCards.map((card, idx) => (
            <article
              key={card.title}
              data-aos="fade-up"
              data-aos-delay={String(idx * 70)}
              className="relative p-6 rounded-[8px] border border-[#0069B8]/40 border-t-[3px] border-t-[#F15928] bg-[#002A4A]/50 shadow-[0_14px_36px_rgba(0,0,0,0.3)] hover:border-[#009EAD] transition-colors"
            >
              <h3 className="m-0 mb-2.5 text-white font-bold text-[18px] leading-snug">
                {card.title}
              </h3>
              <p className="m-0 text-[#CCE1F1] text-[14.5px] leading-[1.6]">
                {card.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Plain-text Source Attribution */}
        <p className="mt-6 mb-0 text-[#99C3E3] text-[12.5px] leading-relaxed">
          Sources: Frost &amp; Sullivan, MENA Healthcare AI Market Analysis; UAE Ministry of Health and Prevention.
        </p>
      </div>
    </section>
  );
}
