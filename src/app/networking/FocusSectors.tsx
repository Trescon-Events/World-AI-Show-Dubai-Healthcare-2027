"use client";

const segments = [
  "Imaging",
  "Pathology and labs",
  "Hospital executives",
  "Digital and IT",
  "Procurement",
  "Chains and polyclinics",
  "Clinical service heads",
  "Payers and regulators",
  "Genomics",
  "Nursing and operations",
  "Government health bodies",
  "Investors",
];
export function FocusSectors({ light = false }: { light?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {segments.map((s) => (
        <span
          key={s}
          className={
            light
              ? "px-5 py-2.5 rounded-[4px] border border-[#CCE1F1] bg-[#F7F9FC] text-[#08121E] text-[15px] font-semibold"
              : "px-5 py-2.5 rounded-[4px] border border-[#009EAD]/45 bg-[#002A4A]/50 text-[#F7F9FC] text-[15px] font-semibold"
          }
        >
          {s}
        </span>
      ))}
    </div>
  );
}