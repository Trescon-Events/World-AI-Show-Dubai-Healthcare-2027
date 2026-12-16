import { PageHero, Section, CardGrid } from "../NetworkingShared";

const steps = [
  { title: "1 · Scan", desc: "Take a quick selfie or upload a photo." },
  { title: "2 · Find", desc: "AI scans the full library for every photo of you." },
  { title: "3 · Share", desc: "Download in high resolution or share." },
];

const seriesPhotos = [
  { src: "/dubai/healthcare/images/wais-dubai/gallery-01-keynote.jpg", caption: "Keynote stage · From the World AI Show series" },
  { src: "/dubai/healthcare/images/wais-dubai/gallery-02-panel.jpg", caption: "Panel discussion · From the World AI Show series" },
  { src: "/dubai/healthcare/images/wais-dubai/gallery-03-qa.jpg", caption: "Audience Q&A · From the World AI Show series" },
  { src: "/dubai/healthcare/images/wais-dubai/gallery-04-exhibition.jpg", caption: "Exhibition stands · From the World AI Show series" },
  { src: "/dubai/healthcare/images/wais-dubai/gallery-05-lunch.jpg", caption: "Networking lunch · From the World AI Show series" },
  { src: "/dubai/healthcare/images/wais-dubai/gallery-06-awards.jpg", caption: "Awards & recognition · From the World AI Show series" },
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
        image="/dubai/healthcare/images/wais-dubai/networking-gallery-hero.jpg"
      />

      <Section surface="light" id="steps" title={<>Three <span className="text-[#0069B8]">steps.</span></>}>
        <CardGrid items={steps} light />
      </Section>

      <Section id="before-the-event" title={<>From the World AI Show <span className="text-[#33B1BD]">series</span></>}>
        <p className="m-0 mb-8 text-[#CCE1F1] text-[15px] leading-relaxed">
          From the World AI Show series
        </p>
        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {seriesPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="m-0 overflow-hidden rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 group"
            >
              <div className="aspect-[3/2] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <figcaption className="px-4 py-3 text-[#CCE1F1] text-[13px] font-medium">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}