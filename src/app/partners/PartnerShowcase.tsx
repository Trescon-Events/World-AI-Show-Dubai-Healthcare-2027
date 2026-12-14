"use client";

const packageGroups = [
  "Headline Partner",
  "Platinum Partners",
  "Gold Partners",
  "Silver Partners",
  "Bronze Partners",
  "Premium Exhibitors",
  "Start-up & Exhibitor Pods",
];

const mediaGroups = ["Ecosystem & Alliance Partners", "Media Partners", "Association Partners"];

function Group({ title, empty, light = false }: { title: string; empty: string; light?: boolean }) {
  return (
    <div
      className={
        light
          ? "rounded-[10px] border border-[#CCE1F1] bg-white p-7 shadow-[0_8px_24px_rgba(8,18,30,0.04)] hover:border-[#0069B8] transition-colors"
          : "rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7 hover:border-[#009EAD] transition-colors"
      }
    >
      <h3 className={`m-0 mb-3 font-bold text-[20px] leading-tight ${light ? "text-[#08121E]" : "text-white"}`}>{title}</h3>
      <p className={`m-0 text-[15px] leading-relaxed ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>To be announced</p>
      <p className="sr-only">{empty}</p>
    </div>
  );
}

export function PartnerShowcase() {
  return (
    <>
      <section className="relative py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] border-t border-[#CCE1F1]" id="sponsors">
        <div id="exhibitors" className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <h2 className="m-0 mb-4 text-[#08121E] font-bold leading-tight tracking-[-0.02em] text-[clamp(30px,4vw,46px)]">
            2027 partners <span className="text-[#0069B8]">by package.</span>
          </h2>
          <p className="m-0 mb-10 text-[#334A63] text-[16px]">2027 partners will be announced soon.</p>
          <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
            {packageGroups.map((g) => (
              <Group key={g} title={g} empty="2027 partners will be announced soon." light />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="ecosystem">
        <div id="media" ><div id="associations" className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <h2 className="m-0 mb-10 text-white font-bold leading-tight tracking-[-0.02em] text-[clamp(30px,4vw,46px)]">
            Ecosystem, media &amp; association <span className="text-[#33B1BD]">partners.</span>
          </h2>
          <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
            {mediaGroups.map((g) => (
              <Group key={g} title={g} empty="To be announced." />
            ))}
          </div>
        </div></div>
      </section>
    </>
  );
}
