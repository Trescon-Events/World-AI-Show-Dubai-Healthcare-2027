"use client";

import { useState } from "react";

export function CopyBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bb-accent-bar overflow-hidden p-6 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50">
      <div className="flex items-center justify-between gap-4 mb-3">
        <p className="m-0 text-[#33B1BD] text-[12px] font-bold tracking-[0.14em] uppercase font-sans">{label}</p>
        <button type="button" onClick={copy} className="bb-btn-outline-dark !min-h-0 !py-2 !px-4 text-[13px]" aria-live="polite">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="m-0 whitespace-pre-line text-[#CCE1F1] text-[16px] leading-[1.65]">{text}</p>
    </div>
  );
}
