"use client";

import { useState } from "react";
import { GradientText } from "../Shared";

export const homeFaqs = [
  {
    q: "What is World AI Show – Healthcare & Diagnostics?",
    a: "A two-day Dubai executive summit bringing 300+ hospital, lab, payer and regulator decision-makers into one curated room, with 75–80% targeted as buyers and every sponsor matched to them in advance.",
  },
  {
    q: "When and where is it?",
    a: "Wednesday 2 and Thursday 3 June 2027, 08:30 – 17:15 each day, in Dubai. The venue will be announced soon.",
  },
  {
    q: "How are the two days different?",
    a: "Day 1 is diagnostics: approval, imaging, pathology and precision medicine. Day 2 is care delivery and clinical operations. Many hospital groups send different leaders each day.",
  },
  {
    q: "Who attends?",
    a: "Hospital group executives, radiology and pathology chiefs, lab directors, genomics leads, nursing and operations leaders, CIOs, procurement heads, payers, regulators and investors.",
  },
  {
    q: "How do I attend?",
    a: "Qualified buyers apply for a complimentary Delegate Pass. Solution providers book a capped, paid Business Pass or take part through sponsorship.",
  },
  {
    q: "How does meeting sponsors work?",
    a: "No pre-booked slots. Our team introduces named buyers to sponsors in person at their stands during networking and lunch.",
  },
  {
    q: "What is the Sovereign AI & Cloud event?",
    a: "A separate event at the same venue on the same dates, with its own hall, agenda and buyer list.",
  },
  {
    q: "Who organises the summit?",
    a: "Trescon, the team behind 48 editions of World AI Show across Asia-Pacific and the Middle East and North Africa.",
  },
];

export const healthcareFaqs = [
  {
    q: "What is World AI Show – Healthcare & Diagnostics?",
    a: "World AI Show – Healthcare & Diagnostics is a two-day Dubai executive summit bringing 300+ decision-makers—hospital group executives, diagnostics and laboratory directors, payers, regulators and investors—into one curated room, with 75–80% of the room targeted as buyers and every sponsor matched to them in advance. Day 1 is the diagnostics day: regulatory approval, imaging AI validated on GCC data, digital pathology and lab economics, precision medicine, and the payer evidence that makes diagnostic AI bankable. Day 2 is care delivery and clinical operations: ambient documentation, population health, claims and revenue cycle, virtual care, mental health, workforce and enterprise procurement. Organised by Trescon as part of the World AI Show Industry Series, co-located with World AI Show – Sovereign AI & Cloud.",
  },
  {
    q: "When and where is it?",
    a: "Wednesday 2 and Thursday 3 June 2027, 08:30 – 17:15 each day, in Dubai, United Arab Emirates. The venue will be announced soon.",
  },
  {
    q: "How are the two days different?",
    a: "Day 1 is diagnostics: approval, imaging, pathology and precision medicine. Day 2 is care delivery and clinical operations: ambient documentation, population health, claims, virtual care, mental health, workforce and procurement. Many hospital groups send different leaders on each day.",
  },
  {
    q: "Who attends?",
    a: "300+ decision-makers across the two days, with 75–80% targeted as buyers: hospital group executives, chiefs of radiology and pathology, lab directors, genomics leads, nursing and operations leaders, CIOs, procurement heads, payers, regulators and investors.",
  },
  {
    q: "How do I attend?",
    a: "There are two ways in. Qualified hospital, lab, payer and regulator leaders apply for a complimentary Delegate Pass, which is by invitation and vetted against an active mandate. Solution providers and consultancies book a paid Business Pass, which has a capped quota, or take part through a sponsorship package.",
  },
  {
    q: "What are the five pillars?",
    a: "Detect (imaging AI), Diagnose (digital pathology and lab diagnostics), Personalise (genomics in routine care), Reimburse (approval and payment), and Deliver and Buy (care delivery, operations and enterprise procurement).",
  },
  {
    q: "What happens on the stage?",
    a: "Each day has three buyer-led panels, a government keynote, keynotes and fireside chats, case studies and 1:2 buyer/seller sessions, an Innovation Showcase and four closed-door roundtables. Every clinical session states the problem, the regulatory and deployment status, the supplier's role and the measurable result.",
  },
  {
    q: "How does meeting sponsors work?",
    a: "There are no pre-scheduled meeting slots. Our team introduces named buyers to sponsor representatives in person at their stands during the networking blocks and over lunch.",
  },
  {
    q: "What is the Sovereign AI & Cloud event?",
    a: "World AI Show – Sovereign AI & Cloud is a separate event held at the same venue on the same dates, with its own hall, agenda and buyer list.",
  },
  {
    q: "How can my company take part?",
    a: "Seven packages are available, from Start-up and Exhibitor Pods to the Headline package, with turnkey stands from 4 sqm to 18 sqm that run both days, and six to ten hosted introductions on eligible packages. Enquire for Sponsorship to receive the prospectus.",
  },
  {
    q: "Can start-ups take part?",
    a: "Yes. Start-up Pods are open to companies that are bootstrapped or pre-seed, incorporated on or after January 2024, with revenue under US$1 million.",
  },
  {
    q: "How is my data used?",
    a: "Attendee contact data is shared only with your consent, under the UAE Personal Data Protection Law (PDPL).",
  },
  {
    q: "Who organises the summit?",
    a: "Trescon, the team behind 48 editions of World AI Show across Asia-Pacific and the Middle East and North Africa.",
  },
];
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] border-t border-[#CCE1F1]" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2 className="text-center font-bold text-[#08121E] leading-[1.04] tracking-[-0.02em] text-[clamp(36px,4.8vw,54px)]">
          Frequently asked <GradientText>questions.</GradientText>
        </h2>

        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="w-full mx-auto mt-12 p-[26px_16px] border border-[#CCE1F1] rounded-[10px] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)] max-sm:p-3"
        >
          {homeFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <details
                key={faq.q}
                open={isOpen}
                className="border-b border-[#0069B8]/15 last:border-b-0 group"
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIndex(isOpen ? null : index);
                  }}
                  className="grid grid-cols-[1fr_32px] items-center gap-5 min-h-[68px] px-6 cursor-pointer list-none select-none max-sm:gap-3 max-sm:px-2 [&::-webkit-details-marker]:hidden"
                >
                  <strong className="text-[#08121E] font-extrabold text-[18px] group-open:text-[#F15928] transition-colors max-sm:text-[16px] leading-snug">
                    {faq.q}
                  </strong>
                  <i className="text-[#475D75] group-open:text-[#F15928] font-normal not-italic text-right text-xl transition-transform group-open:rotate-45 block">
                    +
                  </i>
                </summary>
                <p className="mt-[-6px] mr-[76px] mb-6 ml-6 text-[#334A63] text-[15px] leading-relaxed max-sm:mx-2 max-sm:mb-[22px]">
                  {faq.a}
                </p>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
