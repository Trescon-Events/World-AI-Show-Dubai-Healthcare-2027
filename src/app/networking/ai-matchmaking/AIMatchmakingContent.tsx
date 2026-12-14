import { PageHero, Section, CardGrid, BenefitList } from "../NetworkingShared";

const steps = [
  { title: "Set your goals", desc: "Choose your day, your pillars and the decisions you are working on." },
  { title: "Review your matches", desc: "The platform suggests relevant buyers or solution providers. Sponsors also see the pre-qualified registration list in advance and choose who they want to meet." },
  { title: "Meet in person", desc: "Our team introduces you during the networking blocks and over lunch, at the sponsor's stand. Eligible sponsor packages include six to ten hosted introductions." },
];

const delegates = [
  "Meet solution providers relevant to your day, your pillar and your current decisions",
  "Say yes only to the introductions you want",
  "Leave with useful contacts, not a pile of business cards",
];

const sponsors = [
  "Meet named buyers you chose in advance",
  "Focus on quality, not volume",
  "Make the most of every networking block across both days",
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
        standfirst="Tell us your role, your day and your pillars. Our matchmaking suggests the connections most likely to matter, and our team turns the best ones into in-person introductions at the stands."
        image="/dubai/healthcare/images/networking/ai-matchmaking-bg.webp"
      />

      <Section surface="light" id="how-it-works" title={<>How it <span className="text-[#0069B8]">works.</span></>}>
        <CardGrid items={steps} light />
      </Section>

      <Section id="benefits" title={<>Built for both <span className="text-[#33B1BD]">sides of the table.</span></>}>
        <div className="grid grid-cols-2 gap-5 max-[980px]:grid-cols-1">
          <BenefitList heading="For delegates" items={delegates} />
          <BenefitList heading="For sponsors & exhibitors" items={sponsors} />
        </div>
      </Section>

      <section className="py-10 sm:py-12 lg:py-14 bg-[#E5F0F8] border-t border-[#CCE1F1]">
        <p className="m-0 text-center font-sans text-[13px] font-bold tracking-[0.12em] uppercase text-[#0069B8]">
          Powered by · AI-powered platform · KonfHub
        </p>
      </section>
    </>
  );
}