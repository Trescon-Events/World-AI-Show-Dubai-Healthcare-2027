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
      className="relative page-hero-subnav-top pb-[64px] overflow-hidden bg-cover bg-[position:center_top] flex items-center min-h-[460px] max-sm:pb-[48px] max-sm:min-h-[380px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(8, 18, 30, 0.96) 0%, rgba(8, 18, 30, 0.80) 45%, rgba(8, 18, 30, 0.25) 100%), url('${image}')`,
      }}
    >
      <div className="w-full max-w-[1320px] px-4 sm:px-8 lg:px-10 mx-auto relative z-10">
        <span className="inline-flex items-center mb-4 px-3 py-1 border border-[#009EAD]/40 rounded-[4px] text-[#33B1BD] font-sans text-[11.5px] font-bold uppercase tracking-[0.14em] bg-[#002A4A]/50">
          {eyebrow}
        </span>
        <h1 className="m-0 text-white font-bold leading-[1.12] tracking-[-0.028em] text-[28px] sm:text-[38px] lg:text-[48px] max-w-[960px] text-balance">
          {title}
        </h1>
        <p className="max-w-[740px] mt-4 mb-0 text-[#CCE1F1] text-[16px] sm:text-[17.5px] leading-[1.6]">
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

export type Surface = "dark" | "light" | "white" | "ice";

export function Section({
  id,
  title,
  children,
  surface = "dark",
}: {
  id?: string;
  title: ReactNode;
  children: ReactNode;
  surface?: Surface;
}) {
  const isLight = surface !== "dark";
  const bgClass =
    surface === "white"
      ? "bg-white border-[#CCE1F1]"
      : surface === "light"
      ? "bg-[#F7F9FC] border-[#CCE1F1]"
      : surface === "ice"
      ? "bg-[#E5F0F8] border-[#CCE1F1]"
      : "bg-[#08121E] border-[#0069B8]/35";
  return (
    <section id={id} className={`relative py-10 sm:py-12 lg:py-14 border-t ${bgClass}`}>
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2
          className={`m-0 mb-10 font-bold leading-tight tracking-[-0.02em] text-[clamp(30px,4vw,46px)] ${
            isLight ? "text-[#08121E]" : "text-white"
          }`}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Card({ title, desc, light = false }: { title: string; desc: string; light?: boolean }) {
  return (
    <div
      className={
        light
          ? "rounded-[10px] border border-[#CCE1F1] bg-white p-7 shadow-[0_8px_24px_rgba(8,18,30,0.04)] hover:border-[#0069B8] hover:bg-[#F2F7FB] transition-colors"
          : "rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7 hover:border-[#009EAD] transition-colors"
      }
    >
      <h3 className={`m-0 mb-3 font-bold text-[20px] leading-tight ${light ? "text-[#08121E]" : "text-white"}`}>{title}</h3>
      <p className={`m-0 text-[15px] leading-relaxed ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>{desc}</p>
    </div>
  );
}

export function CardGrid({
  items,
  cols = 3,
  light = false,
}: {
  items: { title: string; desc: string }[];
  cols?: 2 | 3;
  light?: boolean;
}) {
  return (
    <div
      className={`grid gap-5 max-sm:grid-cols-1 ${
        cols === 3 ? "grid-cols-3 max-[980px]:grid-cols-2" : "grid-cols-2"
      }`}
    >
      {items.map((i) => (
        <Card key={i.title} title={i.title} desc={i.desc} light={light} />
      ))}
    </div>
  );
}

export function BenefitList({ heading, items, light = false }: { heading: string; items: string[]; light?: boolean }) {
  return (
    <div
      className={
        light
          ? "rounded-[10px] border border-[#CCE1F1] bg-white p-8 shadow-[0_8px_24px_rgba(8,18,30,0.04)]"
          : "rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-8"
      }
    >
      <h3 className={`m-0 mb-5 font-bold text-[22px] ${light ? "text-[#08121E]" : "text-white"}`}>{heading}</h3>
      <ul className="m-0 p-0 list-none flex flex-col gap-3">
        {items.map((b) => (
          <li key={b} className={`flex items-start gap-3 text-[15px] leading-relaxed ${light ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>
            <span
              className={`mt-[3px] grid place-items-center w-[18px] h-[18px] flex-none rounded-full text-[10px] font-bold ${
                light ? "bg-[#E5F0F8] text-[#0069B8]" : "bg-[#F15928]/20 text-[#F15928]"
              }`}
            >
              ✓
            </span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}