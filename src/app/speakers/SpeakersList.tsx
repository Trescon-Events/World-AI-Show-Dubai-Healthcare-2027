"use client";

import { useMemo, useState } from "react";
import { SpeakerCard } from "./SpeakerCard";
import { speakers as pastSpeakers } from "./data";

const FILTER_PILLS = [
  "All",
  "Hospital group executives",
  "Imaging & radiology",
  "Pathology & laboratories",
  "Genomics & precision medicine",
  "Nursing & clinical operations",
  "Payers & regulators",
  "Digital, data & IT",
  "Investors",
] as const;

type FilterPill = (typeof FILTER_PILLS)[number];

function matchesFilter(designation: string, company: string, filter: FilterPill): boolean {
  if (filter === "All") return true;
  const d = `${designation} ${company}`.toLowerCase();
  const has = (...k: string[]) => k.some((x) => d.includes(x));
  switch (filter) {
    case "Hospital group executives":
      return has("ceo", "cio", "cto", "chief", "president", "group", "hospital", "medical");
    case "Imaging & radiology":
      return has("imaging", "radiolog");
    case "Pathology & laboratories":
      return has("patholog", "laborator", "lab ", "diagnostic");
    case "Genomics & precision medicine":
      return has("genom", "precision", "research", "science");
    case "Nursing & clinical operations":
      return has("nurs", "clinical operations", "operations");
    case "Payers & regulators":
      return has("authority", "mohap", "ministry", "government", "policy", "regulat", "insur", "payer");
    case "Digital, data & IT":
      return has("digital", "data", "ai", "information", "analytics", "technology", "it ");
    case "Investors":
      return has("invest", "venture", "capital", "fund");
    default:
      return true;
  }
}

export function SpeakersList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterPill>("All");

  const baseList = useMemo(() => {
    return pastSpeakers.map((s) => ({
      id: s.id,
      name: s.name,
      designation: s.designation,
      company: s.company,
      image: s.image,
      bio: s.bio,
    }));
  }, []);

  const filteredSpeakers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseList.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q) ||
        s.company.toLowerCase().includes(q);
      const matchesPill = matchesFilter(s.designation, s.company, activeFilter);
      return matchesQuery && matchesPill;
    });
  }, [baseList, searchQuery, activeFilter]);

  return (
    <section className="relative py-10 sm:py-12 lg:py-14 bg-[#F7F9FC]" id="lineup">
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10">

        {/* Clinical & Technical Faculty Pre-Announcement Banner (Section 09) */}
        <div className="mb-12 p-7 rounded-[10px] border border-[#CCE1F1] bg-white shadow-[0_12px_32px_rgba(8,18,30,0.06)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[740px]">
            <span className="inline-block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#0069B8] mb-2">
              2027 faculty · announced in rounds
            </span>
            <p className="m-0 text-[#334A63] text-[16px] leading-relaxed">
              The 2027 faculty is being confirmed. Speakers will be announced in rounds ahead of 2–3 June 2027. In the meantime, browse past World AI Show speakers below.
            </p>
          </div>
          <a
            href="/dubai/healthcare/speaker-enquiry/"
            className="bb-btn-primary shrink-0 whitespace-nowrap"
          >
            Have a deployment case study? Apply to speak <span className="bb-btn-arrow">→</span>
          </a>
        </div>

        {/* Search & Filter Controls (Section 09) */}
        <div className="mb-10 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0069B8]/18 pb-6">
            <h2 className="font-bold text-[#08121E] leading-tight tracking-[-0.01em] text-[clamp(28px,3.6vw,42px)] m-0">
              Past World AI Show speakers
            </h2>

            {/* Search by name, title or organisation */}
            <div className="relative w-full max-w-[360px]">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, title or organisation"
                className="w-full h-[44px] px-4 rounded-[4px] bg-white border border-[#CCE1F1] text-[#08121E] text-[14px] placeholder:text-[#475D75] focus:outline-none focus:border-[#0069B8] transition-colors"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActiveFilter(pill)}
                  className={`px-4 py-2 rounded-[4px] font-sans text-[12px] uppercase tracking-[0.12em] font-bold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#0069B8] text-white border-[#0069B8]"
                      : "bg-white text-[#334A63] border-[#CCE1F1] hover:border-[#0069B8] hover:text-[#0069B8]"
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        {filteredSpeakers.length === 0 ? (
          <p className="text-[#475D75] text-lg">No speakers match your search.</p>
        ) : (
          <div className="speaker-grid grid grid-cols-4 gap-[20px] max-[980px]:grid-cols-2 max-sm:grid-cols-1">
            {filteredSpeakers.map((speaker, index) => (
              <SpeakerCard
                key={speaker.id}
                name={speaker.name}
                role={speaker.designation}
                company={speaker.company}
                image={speaker.image}
                bio={speaker.bio}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
