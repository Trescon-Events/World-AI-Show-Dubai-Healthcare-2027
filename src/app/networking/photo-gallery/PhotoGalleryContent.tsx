import { PageHero, Section, CardGrid, BenefitList } from "../NetworkingShared";

const steps = [
  { title: "Scan your face", desc: "Take a quick selfie or upload a photo to the secure gallery." },
  { title: "Get your photos", desc: "The AI scans the full event library for every photo featuring you." },
  { title: "Share", desc: "View, download in high resolution, or share to your social channels." },
];

const attendees = [
  "Find your photos with AI face recognition",
  "A personal gallery of your moments",
  "Download and share in real time",
];

const sponsors = [
  "Branded photo frames and logos",
  "More social visibility as attendees share",
  "Stay visible after the event",
];

export function PhotoGalleryContent() {
  return (
    <>
      <PageHero
        eyebrow="AI Photo Gallery"
        title={
          <>
            Find your event <span className="text-[#33B1BD]">photos instantly.</span>
          </>
        }
        standfirst="Upload a selfie and our AI finds every photo of you from both days: no scrolling, no searching."
        image="/dubai/healthcare/images/agenda/Agenda-bg.webp"
      />

      <Section surface="light" id="steps" title={<>Three <span className="text-[#0069B8]">steps.</span></>}>
        <CardGrid items={steps} light />
      </Section>

      <Section id="benefits" title={<>For attendees <span className="text-[#33B1BD]">and sponsors.</span></>}>
        <div className="grid grid-cols-2 gap-5 max-[980px]:grid-cols-1">
          <BenefitList heading="For attendees" items={attendees} />
          <BenefitList heading="For sponsors & exhibitors" items={sponsors} />
        </div>
      </Section>

      <Section surface="light" id="before-the-event" title={<>From the World AI Show <span className="text-[#0069B8]">series.</span></>}>
        <p className="m-0 max-w-[760px] text-[#334A63] text-[18px] leading-relaxed">
          Until 2 June 2027, photos from past World AI Show editions are shown here, labelled &lsquo;From the World AI Show series&rsquo;.
        </p>
      </Section>
    </>
  );
}