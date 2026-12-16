import { PageHero, Section, CardGrid } from "../NetworkingShared";

const steps = [
  { title: "1 · Scan", desc: "Take a quick selfie or upload a photo." },
  { title: "2 · Find", desc: "AI scans the full library for every photo of you." },
  { title: "3 · Share", desc: "Download in high resolution or share." },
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
        standfirst="Upload a selfie. Get every photo of you from both days."
        image="/dubai/healthcare/images/agenda/Agenda-bg.webp"
      />

      <Section surface="light" id="steps" title={<>Three <span className="text-[#0069B8]">steps.</span></>}>
        <CardGrid items={steps} light />
      </Section>

      <Section id="before-the-event" title={<>From the World AI Show <span className="text-[#33B1BD]">series</span></>}>
        <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">
          From the World AI Show series
        </p>
      </Section>
    </>
  );
}