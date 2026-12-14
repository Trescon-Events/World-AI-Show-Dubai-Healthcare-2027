"use client";

import { useEffect, useState, useRef } from "react";

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function Counter({ end, suffix = "", duration = 1400 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

const statsData = [
  { icon: "/dubai/healthcare/icons/stats/1.svg", number: 300, suffix: "+", label: "Decision-makers across the two days" },
  { icon: "/dubai/healthcare/icons/stats/3.svg", number: 75, suffix: "–80%", label: "Targeted buyers in the room" },
  { icon: "/dubai/healthcare/icons/stats/2.svg", number: 60, suffix: "+", label: "Speakers and hosted VIPs" },
  { icon: "/dubai/healthcare/icons/stats/4.svg", number: 8, suffix: "", label: "Closed-door roundtables" },
  { icon: "/dubai/healthcare/icons/stats/5.svg", number: 5, suffix: "", label: "Content pillars" },
];

export function StatsSection() {
  return (
    <section className="relative z-10 bg-[#F7F9FC] pb-[72px] pt-0 overflow-visible max-sm:pb-[52px]" id="attend">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 -mt-12 max-sm:-mt-8">
        <div className="grid grid-cols-5 gap-4 max-[980px]:grid-cols-2 max-[980px]:[&>*:last-child]:col-span-2">
          {statsData.map((stat, idx) => (
            <article
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={String(idx * 80)}
              className="relative min-h-[172px] p-6 border border-[#CCE1F1] rounded-[8px] bg-white shadow-[0_16px_38px_rgba(8,18,30,0.10)] group hover:-translate-y-1 hover:border-[#0069B8] transition-all duration-300 flex flex-col items-center justify-center text-center"
            >
              <div className="grid place-items-center w-11 h-11 mx-auto rounded-[4px] bg-[#08121E] border border-[#0069B8]/40 text-white group-hover:scale-105 group-hover:border-[#009EAD] transition-all duration-200">
                <img
                  src={stat.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] object-contain"
                  aria-hidden="true"
                />
              </div>

              <strong className="block mt-4 text-[#F15928] font-bold text-[36px] leading-none tracking-tight tabular-nums">
                <Counter end={stat.number} suffix={stat.suffix} />
              </strong>

              <p className="mt-2.5 mb-0 text-[#334A63] font-sans text-[12.5px] uppercase tracking-[0.9px] leading-snug font-semibold">
                {stat.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
