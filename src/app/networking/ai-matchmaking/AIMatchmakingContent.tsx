import { PageHero, Section, CardGrid, BenefitList } from "../NetworkingShared";

const steps = [
  { title: "1 · Set your goals", desc: "Your day, pillars and decisions." },
  { title: "2 · Review matches", desc: "Pick who you want to meet." },
  { title: "3 · Meet in person", desc: "We introduce you at the stands during networking and lunch. Eligible sponsors get six to ten." },
];

const delegates = [
  "Only the introductions you want",
  "Useful contacts, not a pile of cards",
];

const sponsors = [
  "Named buyers you chose in advance",
  "Quality over volume",
];

export function AIMatchmakingContent() {
  return (
    <>
      <PageHero
        eyebrow="AI Matchmaking"
        title={
          <>
            Meet the right people. <span className="text-[#33B1BD]">Every time.</span>
          </>
        }
        standfirst="Tell us your role, your day and your pillars. Matchmaking suggests the connections most likely to matter, and our team turns the best into in-person introductions."
        image="/dubai/healthcare/images/wais-dubai/networking-matchmaking-hero.jpg"
      />

      <Section surface="light" id="how-it-works" title={<>How it <span className="text-[#0069B8]">works.</span></>}>
        <CardGrid items={steps} light />
      </Section>

      <Section id="benefits" title={<>Benefits</>}>
        <div className="grid grid-cols-2 gap-5 max-[980px]:grid-cols-1">
          <BenefitList heading="For delegates" items={delegates} />
          <BenefitList heading="For sponsors" items={sponsors} />
        </div>
      </Section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#E5F0F8] border-t border-[#CCE1F1]">
        <p className="m-0 text-center font-sans text-[13px] font-bold tracking-[0.12em] uppercase text-[#0069B8]">
          AI-powered platform · KonfHub
        </p>
      </section>
    </>
  );
}