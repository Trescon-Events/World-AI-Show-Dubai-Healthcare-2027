"use client";

const partnerGroups: { title: string; anchor?: string }[] = [
  { title: "Headline" },
  { title: "Platinum" },
  { title: "Gold" },
  { title: "Silver" },
  { title: "Bronze" },
  { title: "Premium Exhibitors", anchor: "exhibitors" },
  { title: "Pods" },
  { title: "Ecosystem & Alliance", anchor: "ecosystem" },
  { title: "Media", anchor: "media" },
  { title: "Associations", anchor: "associations" },
];

function Group({
  title,
  anchor,
  empty,
  light = false,
}: {
  title: string;
  anchor?: string;
  empty: string;
  light?: boolean;
}) {
  return (
    <div
      id={anchor}
      className={
        light
          ? "rounded-[10px] border border-[#CCE1F1] bg-white p-7 shadow-[0_8px_24px_rgba(8,18,30,0.04)] hover:border-[#0069B8] transition-colors"
          : "rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7 hover:border-[#009EAD] transition-colors"
      }
    >
      <h3 className={`m-0 mb-3 font-bold text-[20px] leading-tight ${light ? "text-[#08121E]" : "text-white"}`}>{title}</h3>
      <p className={`m-0 text-[15px] leading-relaxed ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>
        {empty}
      </p>
    </div>
  );
}

export function PartnerShowcase() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#F7F9FC] border-t border-[#CCE1F1]" id="sponsors">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2 className="m-0 mb-4 text-[#08121E] font-bold leading-tight tracking-[-0.02em] text-[clamp(30px,4vw,46px)]">
          2027 <span className="text-[#0069B8]">partners.</span>
        </h2>
        <p className="m-0 mb-10 text-[#334A63] text-[16px]">2027 partners will be announced soon.</p>
        <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
          {partnerGroups.map((g) => (
            <Group
              key={g.title}
              title={g.title}
              anchor={g.anchor}
              empty="2027 partners will be announced soon."
              light
            />
          ))}
        </div>
      </div>
    </section>
  );
}
