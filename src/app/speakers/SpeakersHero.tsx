"use client";

export function SpeakersHero() {
  return (
    <section
      className="relative min-h-[460px] flex items-center page-hero-top pb-[64px] overflow-hidden bg-cover bg-[position:center_top] bg-no-repeat after:absolute after:inset-x-0 after:bottom-0 after:h-20 after:bg-gradient-to-t after:from-[#08121E] after:to-transparent after:z-0 max-sm:min-h-[380px] max-sm:pb-[48px]"
      style={{
        backgroundImage:
          'linear-gradient(90deg, rgba(8, 18, 30, 0.94) 0%, rgba(8, 18, 30, 0.68) 46%, rgba(8, 18, 30, 0.16) 100%), url("/dubai/healthcare/images/wais-dubai/speakers-hero.jpg")',
      }}
    >
      <div className="relative z-10 w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto">
        <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[980px] text-balance">
          Meet the people who <span className="text-[#33B1BD]">approve, reimburse and buy</span> healthcare AI.
        </h1>
        <p className="m-0 mt-4 max-w-[680px] text-[#CCE1F1] text-[16px] sm:text-[17.5px] leading-[1.6]">
          60+ speakers and hosted VIPs across two days, from hospital groups, reference labs, genome programmes, payers and regulators across the UAE and GCC.
        </p>
      </div>
    </section>
  );
}
