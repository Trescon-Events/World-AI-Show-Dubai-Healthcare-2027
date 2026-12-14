"use client";

const benefits = [
  { title: "Hosted introductions", desc: "Six to ten introductions to named buyers, made in person at your stand, from a pre-qualified registration list you see in advance." },
  { title: "Stage roles", desc: "A keynote, case study, fireside chat or 1:2 session, a panel seat or panel moderation, or a dedicated roundtable, depending on the package." },
  { title: "Turnkey stands", desc: "From pods to 18 sqm stands, running both days with live demos during networking." },
  { title: "Brand visibility", desc: "Logo in digital marketing, onsite branding and the web app, depending on the package." },
  { title: "Content that lasts", desc: "Onsite podcasts for the top packages, the post-event report and the attendee list with contact data, shared with attendee consent." },
  { title: "Add-ons", desc: "Roundtable Sponsor, lanyard, badge, delegate bag, coffee break and lunch branding, innovation elevator pitches and LinkedIn podcast streams." },
];

export function SponsorBenefitsList() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="benefits">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <h2 className="m-0 mb-10 text-white font-bold leading-tight tracking-[-0.01em] text-[clamp(30px,4vw,46px)]">
          What partners <span className="text-[#33B1BD]">get.</span>
        </h2>
        <div className="grid grid-cols-3 gap-5 max-[980px]:grid-cols-2 max-sm:grid-cols-1">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-[10px] border border-[#0069B8]/40 bg-[#002A4A]/50 p-7">
              <h3 className="m-0 mb-3 text-white font-bold text-[20px] leading-tight">{b.title}</h3>
              <p className="m-0 text-[#CCE1F1] text-[15px] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersEnquiryBand() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#08121E] border-t border-[#0069B8]/35" id="enquiry">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="p-12 max-sm:p-8 rounded-[12px] border border-[#0069B8]/40 bg-[#002A4A]/50 shadow-[0_24px_64px_rgba(0,0,0,0.45)] text-center">
          <h2 className="m-0 font-bold text-white leading-[1.08] tracking-[-0.02em] text-[clamp(28px,4vw,46px)]">
            Interested in a package?
          </h2>
          <p className="max-w-[720px] mx-auto mt-4 mb-0 text-[#CCE1F1] text-[17px] leading-relaxed">
            Contact the partnerships team for the Sponsorship Prospectus and stand availability.
          </p>
          <div className="mt-8 flex justify-center">
            <a href="/dubai/healthcare/sponsorship-enquiry/" className="bb-btn-primary max-sm:w-full">
              Enquire for Sponsorship
              <span className="bb-btn-arrow font-mono text-[16px] font-bold">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
