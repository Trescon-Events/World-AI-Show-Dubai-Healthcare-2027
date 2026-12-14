"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { GradientText } from "../Shared";

const PanoramaViewer = dynamic(() => import("./PanoramaViewer"), { ssr: false });

export function VirtualTourSection() {
  const [activeTab, setActiveTab] = useState<"exhibition" | "main-hall">("exhibition");

  return (
    <section className="relative py-10 sm:py-12 lg:py-14 pb-28 bg-[#08121E] min-h-screen">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 flex flex-col items-center">
        
        <div className="text-center mb-10">
          <span className="inline-flex items-center mb-5 px-3.5 py-1.5 border border-[#009EAD]/35 rounded-[4px] text-[#33B1BD] font-sans text-[12px] uppercase tracking-[0.14em] bg-[#009EAD]/10">
            Interactive Experience
          </span>
          <h2 className="font-bold text-white leading-tight tracking-[-1.5px] text-[clamp(36px,4.5vw,54px)] w-full mx-auto mb-4">
            Virtual <GradientText>Tour</GradientText>
          </h2>
          <p className="w-full mx-auto text-white/75 text-[16px] leading-relaxed">
            Immerse yourself in the world-class venue of World AI Show – Healthcare & Diagnostics | Dubai 2027. Explore our healthcare technology demonstration concourse and main plenary halls in fully interactive 360 degrees.
          </p>
        </div>

        {/* Custom Tab Switcher */}
        <div className="flex justify-center mb-10 w-full">
          <div className="inline-flex p-1.5 bg-[#002A4A]/50 border border-[#0069B8]/40 rounded-[6px] shadow-[0_8px_32px_rgba(8,18,30,0.45)] w-full max-w-[500px]">
            <button
              onClick={() => setActiveTab("exhibition")}
              className={`flex-1 py-3.5 max-sm:py-3 rounded-[4px] text-[14px] max-sm:text-[13px] font-extrabold transition-all duration-300 ${
                activeTab === "exhibition"
                  ? "bg-[#0069B8] text-white shadow-[0_4px_16px_rgba(0,105,184,0.3)]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Exhibition Floor
            </button>
            <button
              onClick={() => setActiveTab("main-hall")}
              className={`flex-1 py-3.5 max-sm:py-3 rounded-[4px] text-[14px] max-sm:text-[13px] font-extrabold transition-all duration-300 ${
                activeTab === "main-hall"
                  ? "bg-[#0069B8] text-white shadow-[0_4px_16px_rgba(0,105,184,0.3)]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Main Hall
            </button>
          </div>
        </div>

        {/* 360 Viewer Container */}
        <div className="w-full aspect-video min-h-[500px] max-h-[750px] relative">
          {activeTab === "exhibition" ? (
            <PanoramaViewer imageUrl="https://pub-70eeb092c44c45ee83f856cfdd1a0fd9.r2.dev/images/360/exhibition.png" />
          ) : (
            <PanoramaViewer imageUrl="https://pub-70eeb092c44c45ee83f856cfdd1a0fd9.r2.dev/images/360/main-hall.png" />
          )}
        </div>

      </div>
    </section>
  );
}
