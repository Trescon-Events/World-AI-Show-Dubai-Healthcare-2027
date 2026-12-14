"use client";

import { useEffect, useRef, useState } from "react";

function Counter({ end, prefix = "", suffix = "", duration = 1500 }: { end: number; prefix?: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

const statsData: { number?: number; text?: string; prefix?: string; suffix?: string; label: string }[] = [
  { number: 300, prefix: "", suffix: "+", label: "Decision-makers across two days" },
  { text: "75–80%", label: "Targeted buyers" },
  { number: 60, prefix: "", suffix: "+", label: "Speakers & hosted VIPs" },
  { number: 8, prefix: "", suffix: "", label: "Closed-door roundtables" },
  { number: 48, prefix: "", suffix: "", label: "World AI Show editions" },
];

export function AttendStats() {
  return (
    <div className="grid grid-cols-5 gap-4 mt-9 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
      {statsData.map((stat) => (
        <article
          className="min-h-[143px] p-6 text-center flex flex-col items-center justify-center border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 shadow-[0_16px_40px_rgba(0,0,0,0.35)] group hover:-translate-y-1 hover:border-[#009EAD] transition-all duration-300"
          key={stat.label}
        >
          <strong className="block text-[#33B1BD] text-[34px] font-bold leading-none">
            {stat.text ? stat.text : <Counter end={stat.number ?? 0} prefix={stat.prefix} suffix={stat.suffix} />}
          </strong>
          <span className="block mt-[18px] text-[#CCE1F1] text-[15px] leading-snug">{stat.label}</span>
        </article>
      ))}
    </div>
  );
}
