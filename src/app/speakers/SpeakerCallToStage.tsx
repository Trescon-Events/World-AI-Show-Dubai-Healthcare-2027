"use client";

export function SpeakerCallToStage() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] overflow-visible" id="call-for-speakers">
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Two-column content: Image left, text right */}
        <div className="grid grid-cols-[0.95fr_1.05fr] gap-[56px] items-center max-[980px]:grid-cols-1 max-[980px]:gap-[36px]">
          {/* Visual container */}
          <div className="relative overflow-hidden border border-[#0069B8]/40 rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#08121E]/40 via-transparent to-transparent pointer-events-none z-1" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/dubai/healthcare/images/agenda/accelerating-malaysia-audience.webp"
              alt="Speaker presenting on stage at World AI Show Dubai"
              className="w-full h-[340px] md:h-[420px] filter saturate-[0.96] brightness-[0.96]"
              style={{ objectFit: "cover", objectPosition: "top" }}
              loading="lazy"
            />
          </div>

          <div id="speak">
            <h2 className="m-0 text-white font-bold tracking-[-0.02em] text-[clamp(32px,4vw,48px)] leading-tight mb-5">
              Have <span className="text-[#33B1BD]">deployment results</span> to share?
            </h2>
            <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.65] mb-8">
              We want healthcare leaders who can show what it takes to move diagnostic and clinical AI from validation to approval, payment and everyday use. 300+ decision-makers, 75–80% buyers, and a stage that rewards evidence.
            </p>
            <div>
              <a
                href="/dubai/healthcare/speaker-enquiry/"
                className="bb-btn-primary"
              >
                Apply to Speak <span className="bb-btn-arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
