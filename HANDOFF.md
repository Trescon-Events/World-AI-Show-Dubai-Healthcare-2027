# HANDOFF — World AI Show – Healthcare & Diagnostics | Dubai 2027

Last updated: 2026-12-14 (revised two-day edition: partners incl. ecosystem group, networking suite and enquiry forms, by Antigravity).

## Current state (two-day edition)

- **Event:** World AI Show – Healthcare & Diagnostics · Two days: Wednesday 2 and Thursday 3 June 2027 (Day 1 Diagnostics, Day 2 Care Delivery), 08:30–17:15 each day · Dubai, UAE (venue TBC) · Event by Trescon · co-located with a separate event, World AI Show – Sovereign AI & Cloud. Supersedes the earlier "Healthcare and Life Sciences | 25 March 2027 / March Dubai Cluster" positioning.
- **Base path:** `basePath: "/dubai/healthcare"` in `next.config.ts` (`output: "export"`, `trailingSlash: true`). GitHub Actions (`.github/workflows/deploy.yml`) rewrites `/dubai/healthcare` to `/World-AI-Show-Dubai-Healthcare-2027` for GitHub Pages.
- **Pillars:** Detect, Diagnose, Personalise, Reimburse, Buy.
- **Passes:** complimentary Delegate Pass + paid Business Pass.
- **Header CTAs:** Apply for Delegate Pass + Enquire for Sponsorship (`/dubai/healthcare/sponsorship-enquiry/`).
- **Open TBC links:** Business Pass ticketing URL; Delegate application form URL.
- **Metrics (v5):** 75%+ buy-side ratio, 30+ speakers, 300+ decision-makers, 48 editions delivered.
- **Brand assets:** co-located 51st Global Edition logo lockups in `public/logos/` (header and footer SVGs).
- **Design System (BrandBook):** #0069B8, #009EAD, #F15928 (white text only), #08121E, #0D1B2E, #F7F9FC; Space Grotesk + Plus Jakarta Sans; no gradient text.
- **Form pages** (`sponsorship-`, `speaker-`, `media-`, `association-enquiry`): copy aligned to the revised Word docs 18–21 (association-enquiry is now "Association & Ecosystem Partnership", with the Ecosystem & Alliance Partner Table option; SEO via local `layout.tsx` metadata, back link, eyebrow, H1, intro, UAE PDPL privacy line). HubSpot field options must be updated in HubSpot to match the docs.
- **HubSpot** (`portalId: "2953901"`, `region: "na1"`), form IDs unchanged:
  - Sponsorship Enquiry: `df95eea7-9ada-4e00-b9b4-f5ff2f805a46`
  - General Enquiry: `06b75046-fe04-489d-a1f1-7d30348e6f87`
  - Speaker Onboarding: `e53e1f92-d977-4f75-a7de-b09b23408260`
  - Sponsor Onboarding: `41869806-869f-4b03-9299-2bd9a26b188a`
  - Association Enquiry: `035ac81f-fa4b-4e01-b4d6-a6e47ef33c4d`
  - Speaker Enquiry: `93555166-fc6e-4d46-a81f-faf27cc15b2a`
  - Media Enquiry: `bd0b71bb-4579-4c2c-ab08-382892cf1909`
  - Association Onboarding: `a618f7be-aee4-45cd-934a-f1334d547d1b`
- **Caveat:** `brand/WAIS_Dubai_Healthcare_Specification.html` predates v5. Run `npx tsc --noEmit` and `npm run build` after the v5 edits (not yet verified on the form pages).
## Team Collaboration

- Collaborators: **Lohith** (`lohith/<task>`) and **Nic** (`nic/<task>`).
- Onboarding guide for Nic: `NIC_SETUP_GUIDE.md` (general team guide: `TEAM_SETUP_GUIDE.md`).
- Last verified build: `npx tsc --noEmit` (0 errors) and `npm run build` (35/35 static routes exported cleanly).

- **Partners (doc 13):** new Ecosystem & Alliance Partners group (anchor #ecosystem) alongside Media and Association partners; KonfHub categories must be renamed to match the seven packages and the ecosystem group. Networking suite (docs 14-17) now describes hosted in-person introductions (no pre-scheduled meeting slots); switch off or relabel any KonfHub meeting-booking feature. HubSpot field options for forms 18-21 (day, co-located event, ecosystem option) still need updating in HubSpot.
