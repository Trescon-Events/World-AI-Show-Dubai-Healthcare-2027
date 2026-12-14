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

function Group({ title, empty }: { title: string; empty: string }) {
  return (
    <div className="rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7">
      <h3 className="m-0 mb-3 text-white font-bold text-[20px] leading-tight">{title}</h3>
      <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">To be announced</p>
      <p className="sr-only">{empty}</p>
    </div>
  );
}

export function PartnerShowcase() {
  return (
    <>
      <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="sponsors">
        <div id="exhibitors" className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <h2 className="m-0 mb-4 text-white font-bold leading-tight tracking-[-0.01em] text-[clamp(30px,4vw,46px)]">
            2027 partners <span className="text-[#33B1BD]">by package.</span>
          </h2>
          <p className="m-0 mb-10 text-[#CCE1F1] text-[16px]">2027 partners will be announced soon.</p>
          <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
            {packageGroups.map((g) => (
              <Group key={g} title={g} empty="2027 partners will be announced soon." />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="ecosystem">
        <div id="media" ><div id="associations" className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
          <h2 className="m-0 mb-10 text-white font-bold leading-tight tracking-[-0.01em] text-[clamp(30px,4vw,46px)]">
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
