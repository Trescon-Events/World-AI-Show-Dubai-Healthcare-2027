import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  standfirst,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  standfirst: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section
      className="relative page-hero-subnav-top pb-[88px] overflow-hidden bg-cover bg-[position:center_top] flex items-center min-h-[540px] max-sm:pb-[64px] max-sm:min-h-[460px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8, 18, 30, 0.96) 0%, rgba(8, 18, 30, 0.80) 45%, rgba(8, 18, 30, 0.25) 100%), url('${image}')`,
      }}
    >
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10  mx-auto relative z-10">
        <span className="inline-flex items-center mb-5 px-3.5 py-1.5 border border-[#009EAD]/40 rounded-[4px] text-[#33B1BD] font-sans text-[12px] uppercase tracking-[0.14em] bg-[#002A4A]/50">
          {eyebrow}
        </span>
        <h1 className="m-0 text-white font-bold leading-[1.06] tracking-[-0.01em] text-[clamp(40px,5.2vw,66px)] max-w-[860px]">
          {title}
        </h1>
        <p className="max-w-[760px] mt-6 mb-0 text-[#CCE1F1] text-[19px] leading-relaxed max-sm:text-base">
          {standfirst}
        </p>
        {children}
      </div>
    </section>
  );
}

export function HeroButtons() {
  return (
    <div className="flex flex-wrap items-center gap-4 mt-8 max-sm:flex-col max-sm:items-stretch">
      <a href="/dubai/healthcare/attend/delegate/" className="bb-btn-primary">
        Apply for Delegate Pass
        <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
      </a>
      <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-outline-dark">
        Enquire for Sponsorship
        <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
      </a>
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2 className="m-0 mb-10 text-white font-bold leading-tight tracking-[-0.01em] text-[clamp(30px,4vw,46px)]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7">
      <h3 className="m-0 mb-3 text-white font-bold text-[20px] leading-tight">{title}</h3>
      <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">{desc}</p>
    </div>
  );
}

export function CardGrid({ items, cols = 3 }: { items: { title: string; desc: string }[]; cols?: 2 | 3 }) {
  return (
    <div
      className={`grid gap-5 max-sm:grid-cols-1 ${
        cols === 3 ? "grid-cols-3 max-[980px]:grid-cols-2" : "grid-cols-2"
      }`}
    >
      {items.map((i) => (
        <Card key={i.title} title={i.title} desc={i.desc} />
      ))}
    </div>
  );
}

export function BenefitList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-8">
      <h3 className="m-0 mb-5 text-white font-bold text-[22px]">{heading}</h3>
      <ul className="m-0 p-0 list-none flex flex-col gap-3">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-3 text-[#CCE1F1] text-[15px] leading-relaxed">
            <span className="mt-[3px] grid place-items-center w-[18px] h-[18px] flex-none rounded-full bg-[#F15928]/20 text-[#F15928] text-[10px] font-extrabold">✓</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}