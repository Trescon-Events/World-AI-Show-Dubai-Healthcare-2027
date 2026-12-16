import { PageHero, HeroButtons, Section, CardGrid } from "../NetworkingShared";

const delegates = [
  { title: "Personal agenda", desc: "Plan Day 1, Day 2 or both." },
  { title: "Who is attending", desc: "Flag the providers you want to meet." },
  { title: "Live updates", desc: "Session changes as they happen." },
  { title: "AI matchmaking", desc: "Suggestions by role, day and pillar." },
  { title: "Everything in one place", desc: "Sessions, speakers, sponsors and venue information." },
];

const sponsors = [
  { title: "Reach vetted buyers", desc: "Every delegate is qualified." },
  { title: "Drive stand traffic", desc: "In-app visibility points delegates to your stand and demos." },
  { title: "Message and connect", desc: "Share resources in-app." },
  { title: "Capture leads", desc: "QR scanning, shared with consent." },
];

export function AttendeeAppContent() {
  return (
    <>
      <PageHero
        eyebrow="Attendee App · Powered by KonfHub"
        title={
          <>
            Both days, <span className="text-[#33B1BD]">fully in hand.</span>
          </>
        }
        standfirst="Your guide in Dubai on 2–3 June: your agenda, your roundtable, the people you want to meet and your contacts in one place."
        image="/dubai/healthcare/images/networking/attendee-app-hero-bg.webp"
      >
        <HeroButtons />
      </PageHero>

      <Section surface="light" id="delegates" title={<>For <span className="text-[#0069B8]">delegates</span></>}>
        <CardGrid items={delegates} light />
      </Section>

      <Section surface="white" id="sponsors" title={<>For sponsors &amp; <span className="text-[#0069B8]">exhibitors</span></>}>
        <CardGrid items={sponsors} cols={2} light />
      </Section>
    </>
  );
}