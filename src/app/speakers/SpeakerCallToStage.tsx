"use client";

export function SpeakerCallToStage() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] overflow-visible" id="call-for-speakers">
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">

        {/* Two-column content */}
        <div className="grid grid-cols-[1.12fr_0.88fr] gap-[66px] items-center max-[980px]:grid-cols-1 max-[980px]:gap-[48px] mb-12">
          <div id="speak">
            <h2 className="m-0 text-white font-bold tracking-[-0.02em] text-[clamp(32px,4vw,48px)] leading-tight mb-4">
              Share your <span className="text-[#33B1BD]">deployment evidence</span> in Dubai.
            </h2>
            <p className="m-0 text-[#CCE1F1] text-[16px] leading-[1.65] mb-5">
              World AI Show is looking for healthcare leaders ready to show what it really takes to move diagnostic and clinical AI from validation to approval, payment and everyday use across the care pathway.
            </p>

            {/* Value Highlights */}
            <div className="bb-accent-bar overflow-hidden p-7 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50">
              <strong className="block text-[#33B1BD] text-[12px] font-sans uppercase tracking-[0.14em] mb-5">
                Why speak
              </strong>
              <ul className="m-0 pl-0 list-none flex flex-col gap-5">
                <li className="flex items-start gap-3.5 text-[#CCE1F1] text-[15px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/dubai/healthcare/images/agenda/icon-global.webp"
                    alt="Global icon"
                    className="w-5 h-5 object-contain mt-[3px] select-none flex-shrink-0"
                  />
                  <span>
                    <strong className="text-white">48 editions of World AI Show:</strong> a recognised stage across Asia-Pacific and the Middle East and North Africa.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 text-[#CCE1F1] text-[15px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/dubai/healthcare/images/agenda/icon-speaker.webp"
                    alt="Speaker icon"
                    className="w-5 h-5 object-contain mt-[3px] select-none flex-shrink-0"
                  />
                  <span>
                    <strong className="text-white">300+ decision-makers across two days, with 75–80% targeted as buyers.</strong>
                  </span>
                </li>
                <li className="flex items-start gap-3.5 text-[#CCE1F1] text-[15px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/dubai/healthcare/images/agenda/icon-lightning.webp"
                    alt="Lightning bolt icon"
                    className="w-5 h-5 object-contain mt-[3px] select-none flex-shrink-0"
                  />
                  <span>
                    <strong className="text-white">Buyer-led formats:</strong> panels, keynotes and firesides, case studies, 1:2 sessions and closed-door roundtables.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Visual container */}
          <div className="relative overflow-hidden border border-[#0069B8]/40 rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#08121E]/40 via-transparent to-transparent pointer-events-none z-1" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dubai/healthcare/images/agenda/accelerating-malaysia-audience.webp"
              alt="Speaker presenting on stage at World AI Show Dubai"
              className="w-full h-[360px] md:h-[480px] filter saturate-[0.96] brightness-[0.96]"
              style={{ objectFit: "cover", objectPosition: "top" }}
              loading="lazy"
            />
          </div>
        </div>

        {/* Centered bottom CTAs */}
        <div className="flex justify-center gap-4 mt-8 max-sm:flex-col max-sm:items-center">
          <a
            href="/dubai/healthcare/speaker-enquiry/"
            className="bb-btn-primary"
          >
            Apply to Speak <span className="bb-btn-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
