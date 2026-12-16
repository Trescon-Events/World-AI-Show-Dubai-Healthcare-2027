"use client";

type SponsorLogo = {
  name: string;
  logo: string;
};

/* ── Global enterprise & GCC past series partners (no India/Malaysia logos) ── */
const PAST_SERIES_PARTNERS: SponsorLogo[] = [
  { name: "Google Cloud", logo: "/dubai/healthcare/images/sponsors/india-past/google-cloud.webp" },
  { name: "Dell Technologies & Intel", logo: "/dubai/healthcare/images/sponsors/india-past/Dell-Technologies-Intel.webp" },
  { name: "Hewlett Packard Enterprise", logo: "/dubai/healthcare/images/sponsors/india-past/hewlett-packard.webp" },
  { name: "KPMG", logo: "/dubai/healthcare/images/sponsors/india-past/kpmg.webp" },
  { name: "SAP", logo: "/dubai/healthcare/images/sponsors/india-past/sap.webp" },
  { name: "Oracle", logo: "/dubai/healthcare/images/sponsors/india-past/oracle.webp" },
  { name: "Cisco", logo: "/dubai/healthcare/images/sponsors/india-past/cisco.webp" },
  { name: "Snowflake", logo: "/dubai/healthcare/images/sponsors/india-past/Snowflake.webp" },
  { name: "UiPath", logo: "/dubai/healthcare/images/sponsors/india-past/ui-path.webp" },
  { name: "Automation Anywhere", logo: "/dubai/healthcare/images/sponsors/india-past/automation-anywhere.webp" },
  { name: "Dataiku", logo: "/dubai/healthcare/images/sponsors/india-past/DataIku.webp" },
  { name: "Denodo", logo: "/dubai/healthcare/images/sponsors/india-past/Denodo.webp" },
  { name: "DDN Storage", logo: "/dubai/healthcare/images/sponsors/india-past/ddn.webp" },
  { name: "VMware", logo: "/dubai/healthcare/images/sponsors/india-past/vmware.webp" },
  { name: "Check Point", logo: "/dubai/healthcare/images/sponsors/india-past/check-point.webp" },
  { name: "Darktrace", logo: "/dubai/healthcare/images/sponsors/india-past/darktrace.webp" },
  { name: "SAS", logo: "/dubai/healthcare/images/sponsors/india-past/sas.webp" },
  { name: "Genesys", logo: "/dubai/healthcare/images/sponsors/india-past/Genesys-Logo.webp" },
  { name: "Avaya", logo: "/dubai/healthcare/images/sponsors/india-past/avaya.webp" },
  { name: "Alteryx", logo: "/dubai/healthcare/images/sponsors/india-past/Alteryx.webp" },
  { name: "Thales", logo: "/dubai/healthcare/images/sponsors/india-past/thales.webp" },
  { name: "Trend Micro", logo: "/dubai/healthcare/images/sponsors/india-past/trend-micro.webp" },
  { name: "SonicWall", logo: "/dubai/healthcare/images/sponsors/india-past/sonicwall.webp" },
  { name: "Xerox", logo: "/dubai/healthcare/images/sponsors/india-past/xerox.webp" },
  { name: "DIFC", logo: "/dubai/healthcare/images/sponsors/governments/difc.webp" },
  { name: "Dubai Economy", logo: "/dubai/healthcare/images/sponsors/governments/dubai-economy.webp" },
  { name: "Dubai Police", logo: "/dubai/healthcare/images/sponsors/governments/dubai-police.webp" },
  { name: "Ministry of Finance", logo: "/dubai/healthcare/images/sponsors/governments/ministry-of-finance.webp" },
  { name: "Oman Banks Association", logo: "/dubai/healthcare/images/sponsors/governments/oman-banks-association.webp" },
  { name: "Qatar Financial Centre", logo: "/dubai/healthcare/images/sponsors/governments/qfc.webp" },
  { name: "Oman Chamber of Commerce and Industry", logo: "/dubai/healthcare/images/sponsors/governments/oman-chmaber-of-commerce.webp" },
  { name: "Supreme Council of Energy", logo: "/dubai/healthcare/images/sponsors/governments/supreme-council.webp" },
];

function LogoCard({ item }: { item: SponsorLogo }) {
  return (
    <div className="group relative overflow-hidden flex flex-col items-center justify-center border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50 p-3 hover:-translate-y-1.5 hover:border-[#F15928] transition-all duration-300 select-none w-full aspect-[1.75/1]">
      <div className="w-full h-full flex items-center justify-center bg-white rounded-[12px] p-4 shadow-[inset_0_2px_4px_rgba(0,0,0,0.03)] group-hover:scale-[1.02] transition-all duration-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.logo}
          alt={item.name}
          className="object-contain max-w-full max-h-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export function SponsorsGrid() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="past-partners">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2 className="m-0 mb-6 text-white font-bold leading-tight text-[clamp(26px,3vw,36px)]">
          Past World AI Show series partners
        </h2>
        <div className="grid grid-cols-4 gap-5 max-[980px]:grid-cols-3 max-sm:grid-cols-2">
          {PAST_SERIES_PARTNERS.map((item) => (
            <LogoCard key={item.name} item={item} />
          ))}
        </div>

        <p className="mt-10 mb-0 text-[#CCE1F1] text-[14px] leading-relaxed">
          Past logos are series history only. 2027 logos need written permission from each partner.
        </p>
      </div>
    </section>
  );
}
