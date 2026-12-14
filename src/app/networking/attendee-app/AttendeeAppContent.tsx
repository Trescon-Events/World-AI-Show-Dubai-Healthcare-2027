import { PageHero, HeroButtons, Section, CardGrid } from "../NetworkingShared";

const delegates = [
  { title: "Personal agenda", desc: "Build your day around Day 1 (diagnostics), Day 2 (care delivery) or both, and the pillars that matter to you." },
  { title: "Everything in one place", desc: "Sessions, speakers, sponsors and venue information for both days." },
  { title: "Introductions", desc: "See who is attending and flag the solution providers you would like to be introduced to at their stands." },
  { title: "Real-time updates", desc: "Session changes and announcements as they happen." },
  { title: "AI matchmaking", desc: "Suggested connections based on your role, day and pillar." },
];

const sponsors = [
  { title: "Reach qualified buyers", desc: "Every delegate is vetted, so your in-app connections are relevant." },
  { title: "Drive stand traffic", desc: "In-app visibility points attendees to your stand and live demos during networking on both days." },
  { title: "Message and connect", desc: "Message delegates and share resources in the app." },
  { title: "Capture leads", desc: "QR-based lead capture with role and interest details, shared with attendee consent." },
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
        standfirst="The official World AI Show – Healthcare & Diagnostics app is your guide in Dubai on 2–3 June: your agenda, your roundtable, the people you want to meet and your contacts in one place."
        image="/dubai/healthcare/images/networking/attendee-app-hero-bg.webp"
      >
        <HeroButtons />
      </PageHero>

      <Section surface="light" id="delegates" title={<>For delegates: make every <span className="text-[#0069B8]">hour count</span></>}>
        <CardGrid items={delegates} light />
      </Section>

      <Section surface="white" id="sponsors" title={<>For sponsors &amp; exhibitors: turn visibility <span className="text-[#0069B8]">into pipeline</span></>}>
        <CardGrid items={sponsors} cols={2} light />
      </Section>
    </>
  );
}