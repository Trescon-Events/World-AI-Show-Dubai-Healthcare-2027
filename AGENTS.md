# World AI Show – Healthcare & Diagnostics | Dubai 2027

> **Start here:** read `HANDOFF.md` in full before changing or deploying anything. This file = standing conventions; `HANDOFF.md` = what is true right now.

## Project (Messaging Blueprint, two-day edition)

- **Event Title:** World AI Show – Healthcare & Diagnostics
- **Date & Venue:** Two days: Wednesday 2 and Thursday 3 June 2027 (Day 1 Diagnostics, Day 2 Care Delivery), 08:30–17:15 each day · Dubai, UAE (venue TBC) · Event by Trescon · co-located with a separate event, World AI Show – Sovereign AI & Cloud
- **Live URL:** https://worldaishow.com/dubai/healthcare/
- **Five pillars:** Detect, Diagnose, Personalise, Reimburse, Buy.
- **Passes:** complimentary Delegate Pass (application) + paid Business Pass.
- **Header CTAs:** Apply for Delegate Pass + Enquire for Sponsorship.
- **TBC links:** Business Pass ticketing URL; Delegate application form URL.
- **Stack:** Next.js 16 static export (`output: "export"`, `basePath: "/dubai/healthcare"`, `trailingSlash: true`), React 19, Tailwind 4.

## Build & deploy

- Build/dev: `npm ci`, `npm run dev` (dev server serves under `/dubai/healthcare`), `npm run build` -> `out/`.
- Specification Reference: `brand/WAIS_Dubai_Healthcare_Specification.html` (pre-two-day edition; the two-day Blueprint copy (revised 14 December 2026) takes precedence where they differ).

## Conventions and gotchas

- `basePath` is `/dubai/healthcare`: every internal link/asset must start with `/dubai/healthcare/`.
- Co-located 51st Global Edition logo lockups live in `public/logos/` (header and footer SVGs).
- HubSpot Portal ID: `2953901` (`region: "na1"`). Form IDs stay unchanged.
- Privacy line on forms: UAE Personal Data Protection Law (PDPL).
- UK English throughout (`programme`, `personalised`, `organisation`, `centre`) with "Organised by Trescon".
- Brand tokens: #0069B8, #009EAD, #F15928, #08121E, #0D1B2E, #F7F9FC. No gradient text.
- Never display sponsorship pricing on the public website.