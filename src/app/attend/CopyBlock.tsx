"use client";

import { useState } from "react";

export function CopyBlock({ label, text, theme = "light" }: { label: string; text: string; theme?: "dark" | "light" }) {
  const [copied, setCopied] = useState(false);
  const isLight = theme === "light";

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
    <div
      className={
        isLight
          ? "bb-accent-bar overflow-hidden p-6 border border-[#CCE1F1] rounded-[8px] bg-white shadow-[0_8px_24px_rgba(8,18,30,0.04)]"
          : "bb-accent-bar overflow-hidden p-6 border border-[#0069B8]/40 rounded-[8px] bg-[#002A4A]/50"
      }
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <p className={`m-0 text-[12px] font-bold tracking-[0.14em] uppercase font-sans ${isLight ? "text-[#0069B8]" : "text-[#33B1BD]"}`}>{label}</p>
        <button
          type="button"
          onClick={copy}
          className={`${isLight ? "bb-btn-outline-light" : "bb-btn-outline-dark"} !min-h-0 !py-2 !px-4 text-[13px]`}
          aria-live="polite"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className={`m-0 whitespace-pre-line text-[16px] leading-[1.65] ${isLight ? "text-[#334A63]" : "text-[#CCE1F1]"}`}>{text}</p>
    </div>
  );
}
