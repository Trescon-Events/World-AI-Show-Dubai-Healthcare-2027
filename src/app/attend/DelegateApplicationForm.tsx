"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

const orgTypes = [
  "Hospital group",
  "Independent chain or polyclinic",
  "Reference lab",
  "Genomics or precision medicine",
  "Payer",
  "Regulator or government health body",
  "Investor",
  "Other",
];
const pillars = ["Detect", "Diagnose", "Personalise", "Reimburse", "Buy"];
const roles = ["Approve", "Fund", "Evaluate", "Deploy", "Influence"];
const days = ["Day 1 · Diagnostics", "Day 2 · Care delivery", "Both"];
const horizons = ["Within 6 months", "6–12 months", "12+ months", "Not buying"];

const inputClass =
  "w-full min-h-[48px] px-4 py-3 rounded-[6px] border border-[#CCE1F1]/20 bg-[#002A4A]/45 text-white text-[14.5px] placeholder:text-slate-300/45 focus:outline-none focus:border-[#009EAD] focus:bg-[#003F6E]/55 focus:shadow-[0_0_0_1px_#009EAD] [&>option]:bg-[#08121E]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-[14px] font-semibold text-[#CCE1F1]">
      {label}
      {children}
    </label>
  );
}

function YesNo({ name, legend }: { name: string; legend: string }) {
  return (
    <fieldset className="m-0 p-0 border-0">
      <legend className="mb-2 text-[14px] font-semibold text-[#CCE1F1]">{legend}</legend>
      <div className="flex gap-6 text-[15px] text-[#CCE1F1]">
        {["Yes", "No"].map((v) => (
          <label key={v} className="flex items-center gap-2">
            <input type="radio" name={name} value={v} className="accent-[#009EAD]" />
            {v}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function DelegateApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 border border-[#009EAD]/55 rounded-[10px] bg-[#002A4A]/50 text-center" role="status">
        <h3 className="m-0 mb-3 text-white font-bold text-[26px]">Application received.</h3>
        <p className="m-0 text-[#CCE1F1] text-[17px] leading-[1.6]">
          Each application is checked against an active clinical, diagnostic, regulatory, reimbursement or procurement mandate. Approved delegates receive their pass and early access to the attendee app.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 p-8 border border-[#0069B8]/40 rounded-[10px] bg-[#002A4A]/50 max-sm:p-5">
      <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
        <Field label="First name"><input className={inputClass} name="firstName" required autoComplete="given-name" /></Field>
        <Field label="Last name"><input className={inputClass} name="lastName" required autoComplete="family-name" /></Field>
        <Field label="Job title"><input className={inputClass} name="jobTitle" required autoComplete="organization-title" /></Field>
        <Field label="Organisation"><input className={inputClass} name="organisation" required autoComplete="organization" /></Field>
        <Field label="Work email"><input className={inputClass} type="email" name="email" required autoComplete="email" /></Field>
        <Field label="Mobile"><input className={inputClass} type="tel" name="mobile" required autoComplete="tel" /></Field>
        <Field label="Country"><input className={inputClass} name="country" required autoComplete="country-name" /></Field>
        <Field label="Organisation type">
          <select className={inputClass} name="orgType" required defaultValue="">
            <option value="" disabled>Select</option>
            {orgTypes.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Which day(s) will you attend?">
        <select className={inputClass} name="days" required defaultValue="">
          <option value="" disabled>Select</option>
          {days.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </Field>

      <fieldset className="m-0 p-0 border-0">
        <legend className="mb-2 text-[14px] font-semibold text-[#CCE1F1]">Programmes or areas you are responsible for</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#CCE1F1]">
          {pillars.map((p) => (
            <label key={p} className="flex items-center gap-2">
              <input type="checkbox" name="pillars" value={p} className="accent-[#009EAD]" />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Your role in AI decisions">
        <select className={inputClass} name="aiRole" required defaultValue="">
          <option value="" disabled>Select</option>
          {roles.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </Field>

      <Field label="When do you expect to buy?">
        <select className={inputClass} name="buyingHorizon" required defaultValue="">
          <option value="" disabled>Select</option>
          {horizons.map((h) => <option key={h} value={h}>{h}</option>)}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
        <YesNo name="roundtable" legend="Interested in a closed-door roundtable?" />
        <YesNo name="introductions" legend="Open to hosted introductions with solution providers?" />
      </div>

      <div className="grid gap-3 text-[14px] text-[#CCE1F1] leading-snug">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consentSponsors" className="mt-1 accent-[#009EAD]" />
          <span>Optional: share my contact details with sponsors I meet (UAE PDPL).</span>
        </label>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consentUpdates" className="mt-1 accent-[#009EAD]" />
          <span>Optional: receive updates about World AI Show events.</span>
        </label>
      </div>

      <div>
        <button type="submit" className="bb-btn-primary">Apply for your Delegate Pass</button>
      </div>
    </form>
  );
}
