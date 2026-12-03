# HANDOFF — World AI Show | Healthcare and Life Sciences | Dubai 2027

Last updated: 2026-12-03 (by Antigravity).

## Current state

- **Event Title:** `World AI Show | Healthcare and Life Sciences | Dubai 2027`
- **Date & Format:** `25 March 2027` · `Dubai, UAE` · `1-Day Executive Decision Forum` (`Day 2 of the March Dubai Cluster`, paired back-to-back with `World AI Show | BFSI | Dubai 2027` on `24 March 2027`)
- **Base path:** `basePath: "/dubai/healthcare"` configured in `next.config.ts` with `output: "export"` and `trailingSlash: true`. All internal asset paths and links use `/dubai/healthcare/...`. GitHub Actions (`.github/workflows/deploy.yml`) automatically rewrites `/dubai/healthcare` to `/World-AI-Show-Dubai-Healthcare-2027` when deploying `main` to GitHub Pages.
- **Design System (AI 2047 BrandBook V1.0):** Applied across homepage, header, footer, modals, and all inner pages:
  - Palette: Sovereign Blue `#0069B8`, Signal Teal `#009EAD`, Pulse Orange `#F15928` (`#FFFFFF` text/icons only), Midnight Core `#08121E`, Raised Dark `#0D1B2E`, Cloud White `#F7F9FC`, Pure White `#FFFFFF`.
  - Fonts: `Space Grotesk` (headings) + `Plus Jakarta Sans` (body). No gradient text (`GradientText` uses solid BrandBook accent colour).
- **Brand Assets:** Revised official vector lockup SVGs (`viewBox="0 0 967.36 426.73"` with `25TH GLOBAL EDITION · UAE` pill and `HEALTHCARE & LIFE SCIENCES` subtitle) wired at `public/logos/wais-27-healthcare_header.svg` and `public/logos/wais-27-healthcare_footer.svg`, alongside `public/logos/Wais-series-W.svg` (Global Series lockup).
- **CTA Standardisation (Latest):**
  - Header (desktop & mobile) displays both **Book Tickets** (`/dubai/healthcare/attend/delegate/`) and **Enquire for Sponsorship** (`/dubai/healthcare/sponsorship-enquiry/`) in the same `bb-btn-primary` style.
  - All standard CTAs across the homepage, inner pages, and global popup use strictly **Book Tickets** and **Enquire for Sponsorship**.
  - All General Enquiry CTAs (`/general-enquiry` links/buttons and footer "Contact Us") have been removed from the UI.
  - Speaker sections on the homepage and `/speakers` retain **Apply to Speak** / Speaker Application CTAs.
  - `/exhibition` page and navigation links have been removed.
- **Authoritative Specification:** `brand/WAIS_Dubai_Healthcare_Specification.html` (16 sections, 13 homepage sections S1–S13, 4 reusable components C1–C4).
- **Key Metrics & Governance Enforced Across Active Routes:**
  - `300+` Pre-Qualified Healthcare CXOs
  - `80%+` Buy-Side Institutional Ratio
  - `Business Pass` registration model across all attendance pathways (no complimentary passes)
  - `35–45` Expert Clinical & Technical Speakers
  - `4` Core Sector Content Pillars
  - `48` Global Editions (`42,000+` C-level executives, `2,600+` speakers, `4` continents)
  - 3 Source-Cited Benchmarks: `USD 1.8B+` GCC Digital Health & Clinical AI Market by 2027 (`Frost & Sullivan / IDC Middle East, 2025`), `40%+` Physician Time Consumed by EHR Documentation (`KLAS Research / AMA, 2025`), `100%` Mandate for HIE Interoperability & Sovereign Data Residency (`UAE Federal Law No. 2 of 2019 / Nabidh / Malaffi`).
  - 4 Content Pillars (Clinical Workflows, Ambient AI & Decision Support; Diagnostic Imaging, Precision Medicine & Genomics; Hospital Operations, Capacity & Revenue Cycle Management (RCM); Health Data Sovereignty, Interoperability & SaMD Regulation) + 6-Part Trescon Block Methodology.
  - 1-Day Master Schedule (Thursday 25 March 2027, 08:00–18:30, including 20-min Headline Keynotes, 75-min Parallel Breakout Clinics A & B, and 2 CXO Closed-Door Boardroom Suites).
  - Commercial Sponsorship & Concourse Footprints (`12 sqm` Speaking Sponsors, `9 sqm` Engagement & Industry Partners, `6 sqm` Concourse Turnkey Exhibitors, `15-buyer` CXO Closed-Door Boardrooms — no public pricing displayed).
  - HubSpot Forms (`portalId: "2953901"`, `region: "na1"`) wired with UAE PDPL unbundled consent checkboxes and UAE Federal Law No. 2 of 2019 domestic health data residency governance:
    - Sponsor Enquiry (`/sponsorship-enquiry`): `df95eea7-9ada-4e00-b9b4-f5ff2f805a46`
    - General Enquiry (`/general-enquiry`): `06b75046-fe04-489d-a1f1-7d30348e6f87` (route still builds; all public CTAs pointing here were removed)
    - Speaker Onboarding (`/speaker-onboarding`): `e53e1f92-d977-4f75-a7de-b09b23408260`
    - Sponsor Onboarding (`/sponsor-onboarding`): `41869806-869f-4b03-9299-2bd9a26b188a`
    - Association Enquiry (`/association-enquiry`): `035ac81f-fa4b-4e01-b4d6-a6e47ef33c4d`
    - Speaker Enquiry (`/speaker-enquiry`): `93555166-fc6e-4d46-81f-faf27cc15b2a`
    - Media Enquiry (`/media-enquiry`): `bd0b71bb-4579-4c2c-ab08-382892cf1909`
    - Association Onboarding (`/association-onboarding` & `/association-partner-onboarding`): `a618f7be-aee4-45cd-934a-f1334d547d1b`

## Team Collaboration

- Collaborators: **Lohith** (`lohith/<task>`) and **Nic** (`nic/<task>`).
- Onboarding guide for Nic: `NIC_SETUP_GUIDE.md` (general team guide: `TEAM_SETUP_GUIDE.md`).
- Last verified build: `npx tsc --noEmit` (0 errors) and `npm run build` (35/35 static routes exported cleanly).
