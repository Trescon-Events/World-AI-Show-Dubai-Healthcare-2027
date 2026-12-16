"use client";

import { GradientText } from "../Shared";

const topBuyerSegments = [
  { name: "Imaging and radiology", share: 13 },
  { name: "Pathology and laboratories", share: 12 },
  { name: "Hospital executives", share: 11 },
  { name: "Digital, data and IT", share: 10 },
  { name: "Procurement and biomedical", share: 9 },
  { name: "Independent chains and polyclinics", share: 9 },
];

const meetingFormats = [
  {
    title: "Hosted introductions",
    desc: "named buyers introduced at sponsor stands",
  },
  {
    title: "Eight closed-door roundtables",
    desc: "15–25 buyers each",
  },
  {
    title: "Two closed-door VIP breakfasts",
    desc: "one each morning",
  },
  {
    title: "Live demos",
    desc: "in every networking block",
  },
  {
    title: "Innovation Showcase",
    desc: "five pitches each afternoon",
  },
];
export function NetworkingSection() {
  return (
    <section className="relative bg-[#F7F9FC] border-t border-[#CCE1F1] overflow-x-clip" id="networking">
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto py-[96px] max-sm:py-[68px]  space-y-20">
        {/* Part 1 · Room Composition (Top 6 Segments Bar Chart) */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="max-w-[740px]">
              <span className="inline-block font-sans text-[12px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2.5">
                Room composition
              </span>
              <h2 className="m-0 font-bold text-[#08121E] leading-[1.06] tracking-[-0.02em] text-[clamp(30px,4vw,48px)]">
                300+ decision-makers. <GradientText>75–80% buyers.</GradientText>
              </h2>
              <p className="mt-4 mb-0 text-[#334A63] text-[16.5px] leading-[1.6]">
                Projected buyer mix across 12 segments.
              </p>
            </div>
            <a
              href="/dubai/healthcare/attend/"
              className="bb-btn-outline-light shrink-0"
            >
              See all segments <span className="bb-btn-arrow">→</span>
            </a>
          </div>

          <div className="p-8 max-sm:p-5 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)] space-y-5">
            {topBuyerSegments.map((seg) => {
              const barPct = Math.round((seg.share / 16) * 100);
              return (
                <div key={seg.name} className="space-y-2">
                  <div className="flex items-center justify-between gap-4 text-[15px] font-bold text-[#08121E]">
                    <span>{seg.name}</span>
                    <span className="text-[#F15928] font-mono tabular-nums">{seg.share}%</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#F7F9FC] border border-[#CCE1F1] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0069B8] to-[#009EAD]"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2 · Formats Built for Meetings */}
        <div>
          <div className="text-center max-w-[780px] mx-auto mb-10">
            <h3 className="m-0 text-[#08121E] font-bold text-[clamp(28px,3.8vw,44px)] leading-[1.08] tracking-[-0.02em]">
              Designed for meetings, <GradientText>not footfall.</GradientText>
            </h3>
          </div>

          <div className="grid grid-cols-6 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {meetingFormats.map((fmt, idx) => (
              <article
                key={fmt.title}
                data-aos="fade-up"
                data-aos-delay={String(idx * 70)}
                className={`p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] hover:-translate-y-0.5 hover:border-[#009EAD] transition-all duration-300 ${
                  idx < 3 ? "col-span-2" : "col-span-3"
                } max-lg:col-span-1`}
              >
                <h4 className="m-0 mb-2.5 text-[#08121E] font-extrabold text-[19px] leading-snug">
                  {fmt.title}
                </h4>
                <p className="m-0 text-[#334A63] text-[15px] leading-[1.6]">
                  {fmt.desc}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Part 3 · Two Ways Into the Room */}
        <div id="two-ways">
          <div className="text-center mb-10">
            <h3 className="m-0 text-[#08121E] font-bold text-[clamp(28px,3.8vw,44px)] leading-[1.08] tracking-[-0.02em]">
              Two ways into <GradientText>the room.</GradientText>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6 overflow-visible max-[980px]:grid-cols-1">
            {/* Door 1: Delegate Pass (Complimentary) */}
            <div
              data-aos="fade-right"
              className="group relative flex flex-col justify-between p-8 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#F15928]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[4px] bg-[#F15928]" />
              <div>
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[#F15928]/10 border border-[#F15928]/35 text-[#F15928] font-sans text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
                  Complimentary · By invitation
                </span>
                <h4 className="m-0 mb-3 text-[#08121E] font-extrabold text-[24px] leading-[1.2]">
                  Delegate Pass
                </h4>
                <p className="m-0 text-[#334A63] text-[15.5px] leading-[1.65] mb-7">
                  For hospital, lab, payer and regulator leaders with an active clinical, diagnostic, regulatory, reimbursement or procurement mandate. Complimentary, by invitation, and vetted.
                </p>
              </div>
              <div>
                <a href="/dubai/healthcare/attend/delegate/" className="bb-btn-primary">
                  Apply for Delegate Pass <span className="bb-btn-arrow">→</span>
                </a>
              </div>
            </div>

            {/* Door 2: Business Pass (Paid) */}
            <div
              data-aos="fade-left"
              className="group relative flex flex-col justify-between p-8 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_14px_38px_rgba(8,18,30,0.06)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#009EAD]"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[4px] bg-[#009EAD]" />
              <div>
                <span className="inline-block px-3 py-1 rounded-[4px] bg-[#009EAD]/12 border border-[#009EAD]/35 text-[#0069B8] font-sans text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
                  Paid · Strictly capped quota
                </span>
                <h4 className="m-0 mb-3 text-[#08121E] font-extrabold text-[24px] leading-[1.2]">
                  Business Pass
                </h4>
                <p className="m-0 text-[#334A63] text-[15.5px] leading-[1.65] mb-7">
                  For healthcare AI vendors, imaging and IVD providers, integrators and consultancies. Paid, with a capped quota to protect the buyer ratio.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a href="/dubai/healthcare/attend/#two-ways" className="bb-btn-outline-light">
                  Book a Business Pass <span className="bb-btn-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
