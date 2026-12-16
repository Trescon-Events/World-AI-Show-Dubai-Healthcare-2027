"use client";

import { type ReactNode } from "react";
import { GradientText } from "../Shared";
import { SpeakerCard } from "../../speakers/SpeakerCard";
import { speakers as fallbackSpeakers } from "../../speakers/data";

export function SpeakersSection({
  heading = (
    <>
      Past speakers at <GradientText>World AI Show</GradientText>
    </>
  ),
}: {
  heading?: ReactNode;
} = {}) {
  const displaySpeakers = fallbackSpeakers.slice(0, 8).map((speaker) => ({
    id: speaker.id,
    name: speaker.name,
    designation: speaker.designation,
    company: speaker.company,
    image: speaker.image,
    bio: speaker.bio || "",
  }));

  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E]" id="speakers">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Title and Header Block */}
        <div className="flex flex-col items-center text-center mb-[50px]">
          <h2 className="m-0 text-center font-bold text-white leading-[1.08] tracking-[-0.02em] text-[clamp(32px,4.4vw,52px)] w-full">
            {heading}
          </h2>
        </div>

        {/* Speakers Grid Container */}
        <div className="speaker-grid grid grid-cols-4 gap-[22px] max-[1080px]:grid-cols-3 max-[768px]:grid-cols-2 max-sm:grid-cols-1">
          {displaySpeakers.map((speaker, index) => (
            <div key={speaker.id} className="relative">
              <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center px-2.5 py-1 rounded-[4px] bg-[#08121E]/85 border border-[#009EAD]/50 text-[#33B1BD] font-sans text-[10px] font-bold uppercase tracking-[0.12em]">
                Past speaker
              </span>
              <SpeakerCard
                name={speaker.name}
                role={speaker.designation}
                company={speaker.company}
                image={speaker.image}
                bio={speaker.bio}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* Explore Speakers Button */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-4">
          <a href="/dubai/healthcare/speakers/" className="bb-btn-outline-dark">
            Explore Speakers <span className="bb-btn-arrow">→</span>
          </a>
        </div>

        {/* Call-to-Stage Block */}
        <div
          data-aos="zoom-in-up"
          className="mt-14 p-9 max-sm:p-6 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex items-center justify-between gap-8 max-lg:flex-col max-lg:text-center"
        >
          <div className="max-w-[740px]">
            <span className="inline-block text-[#33B1BD] font-sans text-[11px] font-bold uppercase tracking-[0.14em] mb-2">
              Call for Speakers
            </span>
            <h3 className="m-0 mb-3 text-white font-bold text-[clamp(24px,3vw,34px)] leading-[1.15] tracking-[-0.01em]">
              Running AI on live patients, slides, claims or rosters? We want you on stage.
            </h3>
            <p className="m-0 text-[#CCE1F1] text-[16px] leading-[1.6]">
              We are building a faculty of 60+ speakers and hosted VIPs: hospital executives, radiology and pathology chiefs, lab and genomics leads, nursing and operations leaders, payers and regulators with real deployment results.
            </p>
          </div>
          <div className="shrink-0">
            <a href="/dubai/healthcare/speaker-enquiry/" className="bb-btn-primary">
              Apply to Speak <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
