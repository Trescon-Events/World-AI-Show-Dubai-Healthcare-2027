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

type StatItem = { number?: number; text?: string; prefix?: string; suffix?: string; label: string };

const overviewStatsData: StatItem[] = [
  { number: 300, prefix: "", suffix: "+", label: "Decision-makers" },
  { text: "75–80%", label: "Buyers" },
  { number: 60, prefix: "", suffix: "+", label: "Speakers & hosted VIPs" },
  { number: 8, prefix: "", suffix: "", label: "Closed-door roundtables" },
  { number: 48, prefix: "", suffix: "", label: "World AI Show editions" },
];

const sponsorStatsData: StatItem[] = [
  { number: 300, prefix: "", suffix: "+", label: "Decision-makers" },
  { text: "75–80%", label: "Buyers" },
  { text: "6–10", label: "Hosted introductions" },
  { text: "1 stand", label: "Both days" },
];

export function AttendStats({
  theme = "light",
  variant = "overview",
}: {
  theme?: "dark" | "light";
  variant?: "overview" | "sponsor";
}) {
  const isLight = theme === "light";
  const statsData = variant === "sponsor" ? sponsorStatsData : overviewStatsData;
  const gridCols = variant === "sponsor" ? "grid-cols-4" : "grid-cols-5";
  return (
    <div className={`grid ${gridCols} gap-4 max-[980px]:grid-cols-2 max-sm:grid-cols-1`}>
      {statsData.map((stat) => (
        <article
          className={
            isLight
              ? "min-h-[143px] p-6 text-center flex flex-col items-center justify-center border border-[#CCE1F1] rounded-[8px] bg-white shadow-[0_8px_24px_rgba(8,18,30,0.05)] group hover:-translate-y-1 hover:border-[#0069B8] transition-all duration-300"
              : "min-h-[143px] p-6 text-center flex flex-col items-center justify-center border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 shadow-[0_16px_40px_rgba(0,0,0,0.35)] group hover:-translate-y-1 hover:border-[#009EAD] transition-all duration-300"
          }
          key={stat.label}
        >
          <strong className={`block text-[34px] font-bold leading-none tabular-nums ${isLight ? "text-[#0069B8]" : "text-[#33B1BD]"}`}>
            {stat.text ? stat.text : <Counter end={stat.number ?? 0} prefix={stat.prefix} suffix={stat.suffix} />}
          </strong>
          <span className={`block mt-[18px] text-[15px] leading-snug ${isLight ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>{stat.label}</span>
        </article>
      ))}
    </div>
  );
}
