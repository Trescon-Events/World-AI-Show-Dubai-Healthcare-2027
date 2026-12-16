"use client";

import { GradientText } from "../Shared";

const pastSeriesPartnersRow1 = [
  { path: "/dubai/healthcare/images/sponsors/india-past/google-cloud.webp", alt: "Google Cloud" },
  { path: "/dubai/healthcare/images/sponsors/india-past/Dell-Technologies-Intel.webp", alt: "Dell Technologies & Intel" },
  { path: "/dubai/healthcare/images/sponsors/india-past/hewlett-packard.webp", alt: "Hewlett Packard Enterprise" },
  { path: "/dubai/healthcare/images/sponsors/india-past/kpmg.webp", alt: "KPMG" },
  { path: "/dubai/healthcare/images/sponsors/india-past/sap.webp", alt: "SAP" },
  { path: "/dubai/healthcare/images/sponsors/india-past/oracle.webp", alt: "Oracle" },
];

const pastSeriesPartnersRow2 = [
  { path: "/dubai/healthcare/images/sponsors/india-past/cisco.webp", alt: "Cisco" },
  { path: "/dubai/healthcare/images/sponsors/india-past/Snowflake.webp", alt: "Snowflake" },
  { path: "/dubai/healthcare/images/sponsors/india-past/ui-path.webp", alt: "UiPath" },
  { path: "/dubai/healthcare/images/sponsors/india-past/automation-anywhere.webp", alt: "Automation Anywhere" },
  { path: "/dubai/healthcare/images/sponsors/india-past/hcl.webp", alt: "HCLTech" },
  { path: "/dubai/healthcare/images/sponsors/india-past/Denodo.webp", alt: "Denodo" },
];

export function SponsorsSection() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-white border-t border-[#CCE1F1] overflow-hidden" id="partners">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* S10 · Sponsor value & commercial proposition */}
        <h2 className="text-center font-bold text-[#08121E] leading-[1.08] tracking-[-0.02em] text-[clamp(32px,4.2vw,50px)] max-w-[920px] mx-auto">
          Meet the buyers deciding what to{" "}
          <GradientText>approve, reimburse and buy for 2027–28.</GradientText>
        </h2>

        <p className="mt-6 max-w-[880px] mx-auto text-center text-[#334A63] text-[17.5px] leading-[1.65] max-sm:text-[15.5px]">
          Middle East hospital groups, reference labs and payers are deciding now which healthcare AI they will approve, reimburse and buy for 2027–28. World AI Show – Healthcare &amp; Diagnostics puts your team directly in front of those named buyers.
        </p>

        <p className="mt-4 max-w-[880px] mx-auto text-center text-[#334A63] text-[17px] leading-[1.65] max-sm:text-[15px]">
          Six to ten hosted introductions at your stand, co-presented case studies, closed-door roundtables and turnkey stands from 4 sqm to 18 sqm, running both days on one stand fee.
        </p>

        <div className="mt-8 flex justify-center">
          <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-primary">
            Enquire for Sponsorship <span className="bb-btn-arrow">→</span>
          </a>
        </div>

        <p className="mt-14 mb-0 text-center font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#0069B8]">
          Past World AI Show series partners
        </p>
      </div>

      {/* Global enterprise/tech past series partner marquee rows */}
      <div className="flex flex-col gap-5 mt-6 w-full overflow-hidden">
        <div className="relative w-full overflow-hidden">
          <div className="logo-marquee-rail flex gap-5 will-change-transform">
            {[...pastSeriesPartnersRow1, ...pastSeriesPartnersRow1, ...pastSeriesPartnersRow1].map((logo, index) => (
              <span
                key={`${logo.alt}-${index}`}
                className="flex-none grid place-items-center w-[190px] h-[82px] rounded-[12px] bg-white border border-[#CCE1F1] shadow-[0_8px_24px_rgba(8,18,30,0.06)] select-none px-4"
              >
                <img
                  src={logo.path}
                  alt={logo.alt}
                  className="max-w-[140px] max-h-[50px] object-contain"
                  loading="lazy"
                  width={140}
                  height={50}
                />
              </span>
            ))}
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="marquee-partners-reverse flex gap-5 will-change-transform">
            {[...pastSeriesPartnersRow2, ...pastSeriesPartnersRow2, ...pastSeriesPartnersRow2].map((logo, index) => (
              <span
                key={`${logo.alt}-${index}`}
                className="flex-none grid place-items-center w-[190px] h-[82px] rounded-[12px] bg-white border border-[#CCE1F1] shadow-[0_8px_24px_rgba(8,18,30,0.06)] select-none px-4"
              >
                <img
                  src={logo.path}
                  alt={logo.alt}
                  className="max-w-[140px] max-h-[50px] object-contain"
                  loading="lazy"
                  width={140}
                  height={50}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
