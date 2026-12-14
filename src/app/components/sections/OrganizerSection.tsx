"use client";

const tresconStats = [
  { value: "500+", label: "Events" },
  { value: "500,000+", label: "Attendees" },
  { value: "1M+", label: "Connections" },
  { value: "5,000+", label: "Exhibitors" },
  { value: "3,500+", label: "Investors" },
  { value: "3,000+", label: "Speakers" },
  { value: "500+", label: "Association and media partners" },
  { value: "120+", label: "Countries" },
];

export function OrganizerSection() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] overflow-hidden" id="organizer">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* S12 · Event by Trescon */}
        <div
          data-aos="zoom-in-up"
          className="p-[48px_56px] border border-[#0069B8]/40 border-t-[#009EAD] rounded-[12px] bg-[#002A4A]/50 shadow-[0_24px_60px_rgba(0,0,0,0.45)] max-sm:p-[32px_22px]"
        >
          <div className="grid grid-cols-[0.65fr_1fr] gap-[56px] items-center max-[980px]:grid-cols-1 max-sm:gap-[28px]">
            <div className="flex flex-col">
              <span className="text-[#33B1BD] font-sans text-[12px] font-bold uppercase tracking-[0.14em] select-none">
                Event by Trescon
              </span>
              <img
                className="block mt-[14px] h-auto object-contain select-none"
                style={{ width: "55%" }}
                src="/dubai/healthcare/logos/Trescon-org.svg"
                alt="Trescon"
                width={270}
                height={80}
              />
            </div>

            <div className="flex flex-col">
              <h2 className="m-0 mb-3 text-white font-bold text-[clamp(26px,3.2vw,38px)] leading-[1.12] tracking-[-0.02em]">
                48 editions of World AI Show. 500+ events worldwide.
              </h2>
              <p className="m-0 text-[#CCE1F1] text-[16px] leading-[1.65]">
                Trescon is a global business events and services company, active for over a decade. World AI Show is one of its signature series, with 48 completed editions across Asia-Pacific and the Middle East and North Africa.
              </p>

              <div className="mt-6">
                <a
                  href="https://www.tresconglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bb-btn-outline-dark"
                >
                  Learn more about Trescon <span className="bb-btn-arrow">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* 8 Trescon Heritage Stats */}
          <div className="grid grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#0069B8]/25 max-lg:grid-cols-2 max-sm:grid-cols-2">
            {tresconStats.map((st) => (
              <div
                key={st.label}
                className="p-5 rounded-[8px] border border-[#0069B8]/35 bg-[#08121E]"
              >
                <strong className="block text-[#F15928] font-bold text-[28px] leading-none mb-2 tabular-nums">
                  {st.value}
                </strong>
                <span className="block text-[#CCE1F1] font-mono text-[12px] leading-snug">
                  {st.label}
                </span>
              </div>
            ))}
          </div>

          <p className="m-0 mt-5 text-white/50 text-[12px]">
            Source: tresconglobal.com, December 2026
          </p>
        </div>
      </div>
    </section>
  );
}
