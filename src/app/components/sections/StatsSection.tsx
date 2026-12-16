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
  { icon: "/dubai/healthcare/icons/stats/1.svg", number: 300, suffix: "+", label: "Decision-makers across two days" },
  { icon: "/dubai/healthcare/icons/stats/3.svg", number: 75, suffix: "–80%", label: "Targeted buyers" },
  { icon: "/dubai/healthcare/icons/stats/2.svg", number: 60, suffix: "+", label: "Speakers and hosted VIPs" },
  { icon: "/dubai/healthcare/icons/stats/4.svg", number: 8, suffix: "", label: "Closed-door roundtables" },
  { icon: "/dubai/healthcare/icons/stats/5.svg", number: 5, suffix: "", label: "Content pillars" },
];

export function StatsSection() {
  return (
    <section
      className="relative z-10 w-full bg-[#0069B8] border-t border-white/15"
      id="attend"
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-5 divide-x divide-white/20 max-[1024px]:grid-cols-2 max-[1024px]:divide-x-0 max-[1024px]:gap-y-3 max-[1024px]:py-4 max-[1024px]:[&>*:last-child]:col-span-2">
          {statsData.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-3 py-4 px-3 lg:py-5 lg:px-4 max-[1024px]:justify-start max-[1024px]:py-1"
            >
              <strong className="shrink-0 text-white font-display font-bold text-[24px] xl:text-[28px] leading-none tracking-[-0.02em] tabular-nums">
                <Counter end={stat.number} suffix={stat.suffix} />
              </strong>
              <span className="text-[#E5F0F8] font-sans text-[12.5px] xl:text-[13.5px] font-medium leading-[1.3]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
