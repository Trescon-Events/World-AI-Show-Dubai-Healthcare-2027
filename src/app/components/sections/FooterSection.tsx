"use client";

export function FooterSection() {
  return (
    <footer className="relative py-12 sm:py-14 pb-8 bg-[#08121E] border-t border-[#009EAD]/35 overflow-visible" id="footer">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Footer Top Column Grid */}
        <div className="grid grid-cols-[1.5fr_0.75fr_0.95fr_0.95fr_0.75fr] gap-[36px] pb-[48px] border-b border-white/25 max-[1080px]:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-[36px]">
          {/* Brand block */}
          <div className="flex flex-col max-[1080px]:col-span-2 max-sm:col-span-1">
            <img
              src="/dubai/healthcare/logos/wais-27-healthcare_footer.svg"
              alt="World AI Show – Healthcare & Diagnostics | Dubai 2027"
              width={320}
              height={94}
              className="w-[min(320px,100%)] h-auto object-contain mb-4 select-none"
            />
            <p className="max-w-[400px] m-0 mt-1 text-[#CCE1F1] text-[14.5px] leading-[1.6]">
              World AI Show – Healthcare &amp; Diagnostics is the two-day Dubai executive summit where healthcare AI gets approved, reimbursed and bought. Convening 300+ decision-makers from hospital groups, laboratories, payers and regulators on 2–3 June 2027 in Dubai. Event by Trescon.
            </p>
            <p className="m-0 mt-4 text-[#33B1BD] font-mono text-[12px] font-semibold leading-relaxed">
              Wednesday 2 and Thursday 3 June 2027 · 08:30 – 17:15 each day · Dubai, UAE (venue to be confirmed)
            </p>
            <p className="m-0 mt-2 text-[#CCE1F1] text-[13.5px] leading-relaxed">
              Co-located with World AI Show – Sovereign AI &amp; Cloud
            </p>
          </div>

          {/* Column 1: Event */}
          <div className="flex flex-col gap-[14px]">
            <h3 className="m-0 mb-1 text-white text-[12px] font-bold uppercase tracking-[0.12em] select-none">
              Event
            </h3>
            <a href="/dubai/healthcare/agenda/agenda/#day-1" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Day 1 Agenda
            </a>
            <a href="/dubai/healthcare/agenda/agenda/#day-2" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Day 2 Agenda
            </a>
            <a href="/dubai/healthcare/agenda/themes/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Five Pillars
            </a>
            <a href="/dubai/healthcare/speakers/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Speakers
            </a>
            <a href="/dubai/healthcare/agenda/the-2030-vision/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Why Dubai, Why June
            </a>
          </div>

          {/* Column 2: Attend */}
          <div className="flex flex-col gap-[14px]">
            <h3 className="m-0 mb-1 text-white text-[12px] font-bold uppercase tracking-[0.12em] select-none">
              Attend
            </h3>
            <a href="/dubai/healthcare/attend/delegate/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Delegate Pass (Complimentary)
            </a>
            <a href="/dubai/healthcare/attend/#two-ways" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Business Pass
            </a>
            <a href="/dubai/healthcare/attend/sponsor/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Sponsor &amp; Exhibit
            </a>
            <a href="/dubai/healthcare/attend/association-partner/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Ecosystem &amp; Alliance Partner Table
            </a>
            <a href="/dubai/healthcare/attend/media-partner/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Media Partner
            </a>
            <a href="/dubai/healthcare/attend/association-partner/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Association Partner
            </a>
          </div>

          {/* Column 3: Get involved */}
          <div className="flex flex-col gap-[14px]">
            <h3 className="m-0 mb-1 text-white text-[12px] font-bold uppercase tracking-[0.12em] select-none">
              Get involved
            </h3>
            <a href="/dubai/healthcare/attend/delegate/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Apply for Delegate Pass
            </a>
            <a href="/dubai/healthcare/sponsorship-enquiry/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Enquire for Sponsorship
            </a>
            <a href="/dubai/healthcare/speaker-enquiry/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Apply to Speak
            </a>
            <a href="/dubai/healthcare/media-enquiry/" className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5">
              Apply for Media Partnership
            </a>
          </div>

          {/* Column 4: Organiser */}
          <div className="flex flex-col gap-[14px]">
            <h3 className="m-0 mb-1 text-white text-[12px] font-bold uppercase tracking-[0.12em] select-none">
              Organiser
            </h3>
            <a
              href="https://www.tresconglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5"
            >
              About Trescon
            </a>
            <a
              href="https://worldaishow.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#99C3E3] text-[14.5px] hover:text-[#33B1BD] transition-colors duration-150 py-0.5"
            >
              World AI Show series
            </a>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="flex items-center justify-between gap-6 pt-[30px] max-md:flex-col max-md:items-start">
          <div className="space-y-1.5">
            <p className="m-0 text-[#33B1BD] font-mono text-[12px] font-semibold leading-relaxed">
              #WorldAIShow #WAISHealthcare #HealthcareAI #DiagnosticsAI #ClinicalAI
            </p>
            <p className="m-0 text-[#66A5D4] font-mono text-[12.5px] leading-relaxed">
              © 2026–2027 World AI Show – Healthcare &amp; Diagnostics. All rights reserved. Event by Trescon.
            </p>
            <p className="m-0 text-[#66A5D4] text-[12px] leading-relaxed">
              Attendee contact data is shared only with the attendee&apos;s consent under the UAE Personal Data Protection Law (PDPL).
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href="https://www.linkedin.com/showcase/world-ai-show/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-[38px] h-[38px] bg-[#002A4A]/50 border border-[#0069B8]/40 rounded-[4px] text-white hover:text-white hover:border-[#009EAD] hover:bg-[#009EAD] active:scale-[0.98] transition-all duration-200"
              aria-label="LinkedIn"
            >
              <svg className="w-[15px] h-[15px] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
            </a>
            <a
              href="https://x.com/WorldAIShow"
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-[38px] h-[38px] bg-[#002A4A]/50 border border-[#0069B8]/40 rounded-[4px] text-white hover:text-white hover:border-[#009EAD] hover:bg-[#009EAD] active:scale-[0.98] transition-all duration-200"
              aria-label="X (Twitter)"
            >
              <svg className="w-[14px] h-[14px] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/world_ai_show?igsh=anRibHE4OHFlOHM%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-[38px] h-[38px] bg-[#002A4A]/50 border border-[#0069B8]/40 rounded-[4px] text-white hover:text-white hover:border-[#009EAD] hover:bg-[#009EAD] active:scale-[0.98] transition-all duration-200"
              aria-label="Instagram"
            >
              <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/channel/UCrJB-EsWzCNPk34FO_N8Qew/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-[38px] h-[38px] bg-[#002A4A]/50 border border-[#0069B8]/40 rounded-[4px] text-white hover:text-white hover:border-[#009EAD] hover:bg-[#009EAD] active:scale-[0.98] transition-all duration-200"
              aria-label="YouTube"
            >
              <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.498 6.163c-.272-1.022-1.074-1.826-2.095-2.098C19.56 3.5 12 3.5 12 3.5s-7.56 0-9.403.565c-1.022.272-1.823 1.076-2.095 2.098C0 8.006 0 12 0 12s0 3.994.502 5.837c.272 1.022 1.073 1.826 2.095 2.098C4.44 20.5 12 20.5 12 20.5s7.56 0 9.403-.565c1.022-.272 1.823-1.076 2.095-2.098C24 15.994 24 12 24 12s0-3.994-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
