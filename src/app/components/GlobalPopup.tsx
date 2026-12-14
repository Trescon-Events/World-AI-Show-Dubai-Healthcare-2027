"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export function GlobalPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage =
    pathname === "/" ||
    pathname === "" ||
    pathname === "/dubai/healthcare" ||
    pathname === "/dubai/healthcare/";

  useEffect(() => {
    if (!isHomePage) return;
    const alreadySeen = sessionStorage.getItem("hasSeenWaisHdPopup");
    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      sessionStorage.setItem("hasSeenWaisHdPopup", "true");
    }, 1500);

    return () => clearTimeout(timer);
  }, [isHomePage]);

  if (!isHomePage || !isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#08121E]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wais-popup-heading"
    >
      <div className="fixed inset-0" onClick={() => setIsOpen(false)} />

      <div className="relative z-10 w-full max-w-[820px] rounded-[10px] border border-[#0069B8]/40 bg-[#08121E] p-8 sm:p-10 shadow-[0_28px_72px_rgba(0,0,0,0.65)] max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
          className="absolute top-5 right-5 grid place-items-center w-9 h-9 rounded-[4px] bg-[#F15928] text-white hover:bg-[#C14720] transition-colors cursor-pointer border-0"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1L13 13M13 1L1 13" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-7">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[4px] border border-[#009EAD]/45 bg-[#002A4A]/50 text-[#33B1BD] font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] mb-3">
            2–3 June 2027 · Dubai
          </span>
          <h2
            id="wais-popup-heading"
            className="m-0 font-display text-white font-bold text-[clamp(26px,3.6vw,38px)] leading-[1.12] tracking-[-0.02em]"
          >
            Two days. Two ways into the room.
          </h2>
        </div>

        {/* Two Pass Cards Side by Side */}
        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
          {/* Card 1: Delegate Pass */}
          <div className="bb-accent-bar overflow-hidden flex flex-col justify-between p-6 rounded-[8px] border border-[#009EAD]/55 bg-[#002A4A]/50">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#009EAD]/15 border border-[#009EAD]/40 text-[#33B1BD] font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] mb-3">
                Complimentary · By invitation
              </span>
              <h3 className="m-0 mb-2.5 text-white font-extrabold text-[20px] leading-snug">
                Delegate Pass · Complimentary
              </h3>
              <p className="m-0 text-[#CCE1F1] text-[14.5px] leading-[1.6] mb-6">
                For hospital, lab, payer and regulator leaders with an active mandate. Free, by invitation, and every application is vetted. Apply for Day 1, Day 2 or both.
              </p>
            </div>
            <a
              href="/dubai/healthcare/attend/delegate/"
              onClick={() => setIsOpen(false)}
              className="bb-btn-primary w-full text-center"
            >
              Apply for Delegate Pass <span className="bb-btn-arrow">→</span>
            </a>
          </div>

          {/* Card 2: Business Pass */}
          <div className="bb-accent-bar overflow-hidden flex flex-col justify-between p-6 rounded-[8px] border border-[#0069B8]/40 bg-[#002A4A]/50">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#0069B8]/20 border border-[#0069B8]/40 text-[#CCE1F1] font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] mb-3">
                Paid · Capped quota
              </span>
              <h3 className="m-0 mb-2.5 text-white font-extrabold text-[20px] leading-snug">
                Business Pass · Limited
              </h3>
              <p className="m-0 text-[#CCE1F1] text-[14.5px] leading-[1.6] mb-6">
                For solution providers and consultancies. Places are capped to protect the buyer ratio.
              </p>
            </div>
            <a
              href="/dubai/healthcare/attend/#two-ways"
              onClick={() => setIsOpen(false)}
              className="bb-btn-outline-dark w-full text-center"
            >
              Book a Business Pass <span className="bb-btn-arrow">→</span>
            </a>
          </div>
        </div>

        {/* Small Link */}
        <p className="m-0 mt-6 text-center text-[#CCE1F1] text-[14px]">
          Looking for a stand and hosted introductions?{" "}
          <a
            href="/dubai/healthcare/sponsorship-enquiry/"
            onClick={() => setIsOpen(false)}
            className="text-[#33B1BD] font-bold hover:text-[#F15928] underline underline-offset-4 transition-colors"
          >
            Enquire for Sponsorship →
          </a>
        </p>
      </div>
    </div>
  );
}
