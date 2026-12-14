"use client";

import { useEffect, useRef, useState } from "react";
import { GradientText } from "../Shared";

interface BenchmarkCardData {
  id: string;
  headline: string;
  desc: string;
  source: string;
  image: string;
  bars: Array<{
    name: string;
    value: number;
    display: string;
    color: string;
    textColor: string;
  }>;
}

const verifiedBenchmarks: BenchmarkCardData[] = [
  {
    id: "01",
    headline: "USD 135B",
    desc: "GCC healthcare spending is projected to reach USD 135 billion by 2027, with the MENA healthcare AI market expanding at a 43% CAGR driven by national digital health and diagnostic modernisation programmes.",
    source: "Source: Frost & Sullivan / MENA Healthcare AI Market Analysis",
    image: "/dubai/healthcare/images/benchmarks/benchmark-01-healthcare.jpg",
    bars: [
      {
        name: "MENA healthcare AI annual growth (CAGR)",
        value: 43,
        display: "43%",
        color: "from-[#C14720] via-[#F15928] to-[#ff7b4f]",
        textColor: "text-[#F15928]",
      },
    ],
  },
  {
    id: "02",
    headline: "2×",
    desc: "Real-world deployment of AI stroke imaging triage across 107 hospitals doubled patient access to time-critical thrombectomy treatment and significantly reduced inter-hospital transfer delays.",
    source: "Source: The Lancet Digital Health",
    image: "/dubai/healthcare/images/benchmarks/benchmark-02-healthcare.jpg",
    bars: [
      {
        name: "Patient access to thrombectomy (107 hospitals)",
        value: 100,
        display: "2×",
        color: "from-[#0069B8] via-[#009EAD] to-[#26c6d9]",
        textColor: "text-[#33B1BD]",
      },
    ],
  },
  {
    id: "03",
    headline: "50%+",
    desc: "Physicians spend over 50% of their working week on indirect clinical tasks, EHR documentation and administrative paperwork rather than direct patient care, accelerating hospital adoption of ambient clinical AI.",
    source: "Source: American Medical Association Organizational Biopsy",
    image: "/dubai/healthcare/images/benchmarks/benchmark-03-healthcare.jpg",
    bars: [
      {
        name: "Share of physician working week on indirect tasks",
        value: 50,
        display: "50%+",
        color: "from-[#C14720] via-[#F15928] to-[#ff7b4f]",
        textColor: "text-[#F15928]",
      },
    ],
  },
];
function BenchmarkCard({ card, index }: { card: BenchmarkCardData; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setExpanded(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      data-aos="fade-up"
      data-aos-delay={String(index * 120)}
      className="group relative p-7 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_24px_60px_rgba(0,0,0,0.45)] text-left flex flex-col justify-between overflow-hidden hover:-translate-y-1 hover:border-[#009EAD] transition-all duration-300"
    >
      <div>
        <strong className="block text-[clamp(28px,2.5vw,34px)] font-bold leading-none tracking-[-0.02em] text-[#F15928] tabular-nums mb-4">
          {card.headline}
        </strong>

        <div className="relative w-full h-[168px] mb-4 overflow-hidden rounded-[8px] bg-[#08121E]/60 flex items-center justify-center">
          <img
            src={card.image}
            alt={card.headline}
            className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
            loading="lazy"
          />
        </div>

        <p className="m-0 text-white/95 font-medium text-[15px] leading-[1.58] mb-5">
          {card.desc}
        </p>

        <div className="space-y-3">
          {card.bars.map((bar) => (
            <div key={bar.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="text-[#CCE1F1]">{bar.name}</span>
                <span className={`${bar.textColor} font-bold tabular-nums shrink-0`}>{bar.display}</span>
              </div>
              <div className="w-full h-[7px] rounded-full bg-[#08121E] overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${bar.color} transition-all duration-1000 ease-out`}
                  style={{ width: expanded ? `${bar.value}%` : "0%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plain-text source citation (never a link per Doc 01 rule) */}
      <div className="mt-5 pt-3 border-t border-[#0069B8]/25">
        <span className="text-white/60 text-[11.5px] leading-snug block">
          {card.source}
        </span>
      </div>
    </article>
  );
}

export function EcosystemSectionDemo() {
  return (
    <section
      className="relative w-full py-20 bg-[#08121E] overflow-hidden flex flex-col items-center max-sm:py-14"
      id="ecosystem"
    >
      <div className="relative z-10 w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto flex flex-col">
        {/* Eyebrow & Heading */}
        <div className="max-w-[920px] mb-12">
          <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#33B1BD] mb-3">
            Why this summit, why now
          </span>
          <h2
            data-aos="fade-up"
            className="m-0 font-bold text-white leading-[1.08] tracking-[-0.02em] text-[clamp(30px,3.8vw,46px)] mb-5"
          >
            Healthcare AI is live in the UAE, but federal product registration is{" "}
            <GradientText>only the starting line.</GradientText>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="80"
            className="m-0 text-[#CCE1F1] text-[17.5px] leading-[1.65] max-sm:text-[15.5px]"
          >
            As diagnostic and clinical AI scales across the major delivery networks, commercial leaders face a multi-gate bottleneck: clearing federal SaMD and IVD approval does not guarantee adoption. Algorithms validated abroad still stall against local GCC clinical validation, emirate-level clinical AI risk governance, payer reimbursement evidence and enterprise procurement.
          </p>
        </div>

        {/* 3 Verified Benchmark Cards */}
        <div className="w-full grid grid-cols-3 gap-6 overflow-visible max-lg:grid-cols-1 mb-10">
          {verifiedBenchmarks.map((card, idx) => (
            <BenchmarkCard key={card.id} card={card} index={idx} />
          ))}
        </div>

        {/* Pull Quote Banner */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="120"
          className="relative w-full p-8 sm:p-9 rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden text-left"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#F15928]" />
          <div className="pl-3 sm:pl-4">
            <p className="m-0 text-white font-semibold text-[clamp(17px,1.9vw,21px)] leading-[1.55]">
              One venue, two days, three decisions. Day 1 is where healthcare AI gets approved and reimbursed. Day 2 is where it gets deployed across the care pathway. Built for solution providers who want meetings with named buyers, not just a stand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
