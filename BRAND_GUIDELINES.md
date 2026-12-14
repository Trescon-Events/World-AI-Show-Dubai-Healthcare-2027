# Brand Design System & Specification Sheet

> Extracted directly from the live **World AI Show: Mumbai 2027** codebase at commit `687dab5` (`index.html`, `src/index.css`, `src/components/*`).  
> Built on the official **80% Sovereign Blue · 15% Signal Teal · 05% Pulse Orange** visual architecture with **Space Grotesk** display typography and **Plus Jakarta Sans** UI/body typography.  
> Drop this file into any new website repository (or attach it in Antigravity) to apply identical branding.

---

## 1. Quick-Start Drop-In Setup

### A. HTML `<head>` Font Imports & Base Body Classes
```html
<meta name="theme-color" content="#08121E" />

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
  rel="stylesheet"
/>

<body class="bg-[#08121E] text-[#08121E] antialiased selection:bg-[#0069B8] selection:text-white">
```

### B. CSS Variables & Tailwind CSS v4 `@theme` Tokens
```css
@import "tailwindcss";

@theme {
  /* Typography Families */
  --font-display: "Space Grotesk", system-ui, -apple-system, sans-serif;
  --font-company: "Space Grotesk", system-ui, -apple-system, sans-serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "Space Grotesk", system-ui, -apple-system, sans-serif;

  /* 80% Sovereign Blue — Primary Brand & Structural Authority */
  --color-sovereign-900: #002A4A;
  --color-sovereign-800: #003F6E;
  --color-sovereign-700: #005493;
  --color-sovereign-500: #0069B8;
  --color-sovereign-400: #3387C6;
  --color-sovereign-300: #66A5D4;
  --color-sovereign-200: #99C3E3;
  --color-sovereign-100: #CCE1F1;
  --color-sovereign-50: #E5F0F8;
  --color-sovereign-0: #F2F7FB;

  /* 15% Signal Teal — Intelligence, Highlights, Active Indicators & Focus */
  --color-teal-900: #003F45;
  --color-teal-800: #005F68;
  --color-teal-700: #007E8A;
  --color-teal-500: #009EAD;
  --color-teal-400: #33B1BD;
  --color-teal-300: #66C5CE;
  --color-teal-200: #99D8DE;
  --color-teal-100: #CCECEF;
  --color-teal-0: #E5F5F7;

  /* 05% Pulse Orange — High-Conversion CTAs & Priority Accents */
  --color-pulse-900: #602410;
  --color-pulse-800: #913518;
  --color-pulse-700: #C14720;
  --color-pulse-500: #F15928;
  --color-pulse-400: #F47A53;
  --color-pulse-300: #F79B7E;
  --color-pulse-200: #F9BDA9;
  --color-pulse-100: #FCDED4;
  --color-pulse-0: #FEEEE9;

  /* Core Brand Neutrals */
  --color-cloud-white: #F7F9FC;
  --color-midnight-core: #08121E;
}

:root {
  --bg-obsidian: #08121E;
  --bg-dark-primary: #08121E;
  --bg-light-primary: #F7F9FC;
  --brand-primary: #0069B8;
  --brand-secondary: #009EAD;
  --brand-accent: #F15928;
  --ease-executive: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 2. Exact Color Palette Specification

### Color Proportion Rule (80 / 15 / 05)
- **80% Sovereign Blue + Core Neutrals (`#08121E`, `#FFFFFF`, `#F7F9FC`, `#0069B8`):** Page canvases, structural sections, secondary buttons, borders, headers, footers, typography, and KPI figures.
- **15% Signal Teal (`#009EAD`, `#33B1BD`, `#66C5CE`):** Active nav underlines, dark-mode eyebrow/heading highlights, hover accents, interactive focus rings, form focus states, and brand graphic patterns.
- **05% Pulse Orange (`#F15928`, hover `#C14720`):** Reserved strictly for primary conversion CTAs (*Book Tickets*, *Enquire Now*, *Enquire for Sponsorship*, form submit), required field asterisks (`*`), tri-brand gradient endpoint, and urgency badges (`ADMIT ONE`).

### A. Sovereign Blue Scale (`80%`)
| Token | Hex | RGB | Primary Usage |
|---|---|---|---|
| `sovereign-900` | `#002A4A` | `0, 42, 74` | Dark card surfaces (`#002A4A/50`), dark nav buttons, dark form inputs (`rgba(0,42,74,0.45)`), hover row fill in dark dropdowns |
| `sovereign-800` | `#003F6E` | `0, 63, 110` | Deep gradient endpoint (credential ticket stub bottom), dark form input focus fill (`rgba(0,63,110,0.55)`) |
| `sovereign-700` | `#005493` | `0, 84, 147` | Hover state for Sovereign Blue buttons (`#0069B8` → `#005493`) |
| **`sovereign-500`** | **`#0069B8`** | **`0, 105, 184`** | **Primary Brand Blue:** text highlight on light headings, active sub-nav tabs, secondary/informational CTAs, icon accents, KPI numbers, text selection background |
| `sovereign-400` | `#3387C6` | `51, 135, 198` | Mid-tone sovereign tint for charts/gradients |
| `sovereign-300` | `#66A5D4` | `102, 165, 212` | Subtle dark-mode borders (`#66A5D4/40`), footer copyright / muted legal text on dark |
| `sovereign-200` | `#99C3E3` | `153, 195, 227` | Secondary/nav links on dark (`FooterSection`, helper text on dark, HubSpot legal copy) |
| `sovereign-100` | `#CCE1F1` | `204, 225, 241` | **Primary Light Border / Hairline Divider** (`border-[#CCE1F1]`, grid `gap-px` separators) & primary body copy on dark backgrounds |
| `sovereign-50` | `#E5F0F8` | `229, 240, 248` | Hero stats bar fill, ice-tinted sections, icon badge fill on light, light secondary button hover |
| `sovereign-0` | `#F2F7FB` | `242, 247, 251` | Subtle card hover tint on light, metadata strip background, hero body copy on dark (`text-[#F2F7FB]`) |

### B. Signal Teal Scale (`15%`)
| Token | Hex | RGB | Primary Usage |
|---|---|---|---|
| `teal-900` | `#003F45` | `0, 63, 69` | Deepest teal shade |
| `teal-800` | `#005F68` | `0, 95, 104` | Dark teal surface shade |
| `teal-700` | `#007E8A` | `0, 126, 138` | Dark-contrast teal for light surfaces |
| **`teal-500`** | **`#009EAD`** | **`0, 158, 173`** | **Primary Signal Teal:** active nav underline (`2px`), WCAG `:focus-visible` outline, form focus border/ring, checkbox/radio `accent-color`, select chevron, hover card border, gradient midpoint |
| **`teal-400`** | **`#33B1BD`** | **`51, 177, 189`** | **Primary Dark-Mode Accent:** hero tagline highlight & date/location icons, heading highlights on dark (`Past Series Speakers`), dark eyebrows, dark hover link/button text, active dropdown item |
| `teal-300` | `#66C5CE` | `102, 197, 206` | Bright link hover on dark hero (`Book Tickets`), dark micro-linear SVG stroke |
| `teal-200` | `#99D8DE` | `153, 216, 222` | Soft cyan-teal highlight |
| `teal-100` | `#CCECEF` | `204, 236, 239` | Credential stub eyebrow label (`EXECUTIVE CREDENTIAL`) on Sovereign Blue |
| `teal-0` | `#E5F5F7` | `229, 245, 247` | Soft teal badge/surface tint on light |

### C. Pulse Orange Scale (`05%`)
| Token | Hex | RGB | Primary Usage |
|---|---|---|---|
| `pulse-900` | `#602410` | `96, 36, 16` | Deepest orange shade |
| `pulse-800` | `#913518` | `145, 53, 24` | Dark pressed orange |
| **`pulse-700`** | **`#C14720`** | **`193, 71, 32`** | **Primary CTA Hover State** (`#F15928` → `#C14720`) |
| **`pulse-500`** | **`#F15928`** | **`241, 89, 40`** | **Primary Conversion CTA Fill** (white text), `ADMIT ONE` tag, required `*` marker, tri-brand gradient endpoint |
| `pulse-400` | `#F47A53` | `244, 122, 83` | Softened pulse highlight |
| `pulse-300` | `#F79B7E` | `247, 155, 126` | Form validation error text on dark (`.hs-error-msg`) |
| `pulse-200` | `#F9BDA9` | `249, 189, 169` | Light pulse border/tint |
| `pulse-100` | `#FCDED4` | `252, 222, 212` | Subtle pulse badge fill |
| `pulse-0` | `#FEEEE9` | `254, 238, 233` | Softest warm pulse wash |

### D. Core Neutrals & Text Ink Tokens
| Role | Token / Hex | Usage |
|---|---|---|
| Midnight Core | `#08121E` | Primary dark section background, sticky header, footer, primary heading & body ink on light backgrounds |
| Cloud White | `#F7F9FC` | Primary off-white alternating section background, credential card surface |
| Pure White | `#FFFFFF` | Primary light section background, card surfaces, pure-white logo tiles, primary ink on dark backgrounds |
| Subtle Card Hover | `#FAFBFD` | Subtle hover tint on neutral white cards/tiles |
| Slate Body (Light) | `#334A63` | Primary paragraph & description text on white / Cloud White surfaces |
| Muted Label (Light) | `#475D75` | Metadata labels, uppercase `<dt>` captions on light surfaces |
| Form Label (Dark) | `#E2E8F0` | Form field labels on dark `#08121E` pages |
| Form Option (Dark) | `#D4DCE8` | Checkbox / radio option labels on dark forms |

---

## 3. Typography Specification

### A. Font Families & Loaded Weights
| CSS Variable | Tailwind Class | Font Family | Loaded Weights | Role |
|---|---|---|---|---|
| `--font-display` | `font-display` | `"Space Grotesk", system-ui, -apple-system, sans-serif` | `500`, `600`, `700` | All headings (`H1`–`H3`, card titles), hero dates/location, KPI statistics, credential titles |
| `--font-sans` | `font-sans` | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` | `400`, `500`, `600`, `700`, `800` | Body copy, eyebrows/kickers, navigation, buttons, form labels/inputs, metadata, footer links |
| `--font-company` | `font-company` | `"Space Grotesk", system-ui, -apple-system, sans-serif` | `700` | Uppercase speaker/company badge labels |
| `--font-mono` | `font-mono` | `"Space Grotesk", system-ui, -apple-system, sans-serif` | `500`, `600`, `700` | Technical codes, tabular identifiers |

### B. Fluid Modular Type Scale (`1.200` Ratio) & Text Roles

```css
.type-h1 {
  font-family: var(--font-display);
  font-size: clamp(2.125rem, 1.45rem + 2.2vw, 3.5625rem); /* 34px -> 57px */
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.025em;
}

.type-h2 {
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 1.35rem + 1.8vw, 3rem); /* 30px -> 48px */
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.type-h3 {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.15rem + 1.2vw, 2.5rem); /* 24px -> 40px */
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}
```

| Role | Font Family | Size (Mobile → Desktop) | Weight | Line Height | Letter Spacing | Transform / Notes |
|---|---|---|---|---|---|---|
| **Home Hero H1** | `Space Grotesk` | `22px` → `clamp(21px, min(2.65vw, 4.2vh), 38px)` | `700` | `1.20` → `1.18` | `-0.025em` | Highlight line in `#33B1BD` |
| **Inner Page Hero H1** | `Space Grotesk` | `28px` → `38px` (`sm`) → `48px` (`lg`) | `700` | `1.12` | `-0.028em` | White on dark photo scrim |
| **Executive Statement Band** | `Space Grotesk` | `21px` → `27px` (`sm`) → `33px` (`lg`) → `36px` (`xl`) | `600` | `1.30` | `-0.022em` | `border-l-[3px] border-[#0069B8] pl-4 sm:pl-6`, accent span `#0069B8` |
| **Section H2 (`.type-h2`)** | `Space Grotesk` | `30px` → `48px` (`clamp`) | `700` | `1.20` | `-0.025em` | Accent span: `#0069B8` (light) / `#33B1BD` (dark) |
| **Closing CTA Heading** | `Space Grotesk` | `26px` → `32px` → `36px` | `700` | `1.16` | `-0.025em` | Accent span in `#0069B8` |
| **Hero Date / Location** | `Plus Jakarta Sans` | `15px` → `16px` (`sm`) → `17px` (`lg`) | `400` | `1.625` (`leading-relaxed`) | `0` | `#E5F0F8` + `16px` `#33B1BD` icons + `bg-white/25` pipe divider, `tabular-nums` |
| **KPI / Stat Number** | `Space Grotesk` | `clamp(22px, min(2.6vw, 3.4vh), 36px)` | `700` | `1.00` | `-0.02em` | Always apply `tabular-nums`; `#0069B8` on light, vertically centered with label |
| **Card Title (`H3`)** | `Space Grotesk` | `18px` – `20px` | `700` | `1.25`–`1.35` (`leading-snug`) | `-0.015em` to `-0.02em` | `#08121E` (light) / `#FFFFFF` (dark) |
| **Eyebrow / Kicker** | `Plus Jakarta Sans` | `11px` – `12px` | `700` | `1.20` | `0.12em` – `0.16em` | `UPPERCASE`; `#0069B8` (light) / `#33B1BD` (dark) |
| **Hero Subheadline** | `Plus Jakarta Sans` | `14.5px` → `clamp(15px, min(1.4vw, 2.1vh), 18.5px)` | `500` | `1.58` – `1.62` | `0` | Max width `60ch`, `#F2F7FB` |
| **Section Lead / Body** | `Plus Jakarta Sans` | `15px` – `16px` (`15.5px` default) | `400` | `1.65` – `1.72` | `0` | Max width `58ch`–`64ch`; `#334A63` (light) / `#CCE1F1` (dark) |
| **Card Body Copy** | `Plus Jakarta Sans` | `14px` | `400` | `1.62` – `1.65` | `0` | `#334A63` (light) / `#CCE1F1` (dark) |
| **Primary Nav Links** | `Plus Jakarta Sans` | `13.5px` → `14.5px` (`xl`) | `500` | `1.00` | `0` | `#CCE1F1` → `#FFFFFF` hover/active |
| **Buttons / CTAs** | `Plus Jakarta Sans` | `13px` (nav) / `14px`–`14.5px` (section) / `16px` (hero) | `600` (`700` form submit) | `1.00` | `0` | `whitespace-nowrap` |
| **Micro Metadata / Tags** | `Plus Jakarta Sans` | `10.5px` – `12.5px` | `600` – `700` | `1.40` | `0.14em` – `0.18em` (`uppercase`) | `#475D75` / `#0069B8` (light) / `#99C3E3` / `#CCECEF` (dark) |

---

## 4. Surface & Contrast Pairing Matrix

Alternate sections cleanly between light and dark bands so pages maintain executive clarity and hierarchy:

| Surface Theme | Section Background | Top Border | Heading | Heading Accent | Body Text | Eyebrow | Card Background | Card Border |
|---|---|---|---|---|---|---|---|---|
| **White (Primary Light)** | `#FFFFFF` | `#CCE1F1` | `#08121E` | `#0069B8` | `#334A63` | `#0069B8` | `#FFFFFF` (hover `#F2F7FB`) | `#CCE1F1` (hover `#0069B8`) |
| **Cloud White (Off-White)** | `#F7F9FC` | `#CCE1F1` | `#08121E` | `#0069B8` | `#334A63` | `#0069B8` | `#FFFFFF` | `#CCE1F1` (hover `#0069B8`) |
| **Sovereign Ice Tint** | `#E5F0F8` | `#CCE1F1` | `#08121E` | `#0069B8` | `#08121E` / `#334A63` | `#0069B8` | `#FFFFFF` | `#CCE1F1` |
| **Midnight Core (Dark)** | `#08121E` + `DarkBrandBackdrop` | `rgba(0,105,184,0.35)` or `rgba(0,158,173,0.35)` | `#FFFFFF` | `#33B1BD` | `#CCE1F1` | `#33B1BD` | `rgba(0,42,74,0.50)` | `rgba(0,105,184,0.40)` (hover `#009EAD`) |

---

## 5. Core UI Component Tokens

### A. Buttons & CTAs
| Variant | Fill | Text | Border | Hover | Radius & Height | Shadow |
|---|---|---|---|---|---|---|
| **Primary Conversion CTA** | `#F15928` | `#FFFFFF` | None | `#C14720` | `rounded-[4px]`, `h-11`–`h-12` (`h-9`–`h-10` in navbar) | `0 12px 32px rgba(241, 89, 40, 0.32)` |
| **Sovereign Brand CTA** | `#0069B8` | `#FFFFFF` | None | `#005493` | `rounded-[4px]`, `h-12` | `0 10px 28px rgba(0, 105, 184, 0.24)` |
| **Secondary Outline (Light BG)** | `#FFFFFF` | `#0069B8` | `1px solid #0069B8` | `bg-[#E5F0F8]` | `rounded-[4px]`, `h-11`–`h-12` | None |
| **Secondary Ghost (Dark BG)** | `rgba(0, 42, 74, 0.45)` | `#F7F9FC` / `#FFFFFF` | `1px solid rgba(102, 165, 212, 0.45)` | `border-[#33B1BD] text-[#33B1BD]` | `rounded-[4px]`, `h-9`–`h-11` | `backdrop-blur-sm` |
| **Text Link CTA (Hero Dark)** | Transparent | `#FFFFFF` | Bottom `1.5px solid rgba(255,255,255,0.8)` | `border-[#66C5CE] text-[#66C5CE]` | `pb-1.5` | Text drop-shadow |
| **Media Control Pill (Dark)** | `rgba(8, 18, 30, 0.75)` | `#FFFFFF` (`#33B1BD` icon) | `1px solid rgba(0, 158, 173, 0.45)` | `border-[#33B1BD] bg-[#002A4A]/90` | `rounded-full`, `h-10`–`h-11` | `0 8px 24px rgba(0,0,0,0.35)` |

- All buttons use `active:scale-[0.98]` and arrow icons (`ArrowRight` / `ArrowUpRight`) animate `group-hover:translate-x-0.5` or `translate-x-1`.

### B. Sticky Header (`Navbar`) & Footer
- **Header:** Fixed full-width solid `#08121E`.
  - Default height: `60px` (`sm: 64px`, `xl: 68px`, `2xl: 72px`), bottom border `rgba(255,255,255,0.10)`.
  - Scrolled height: `52px` (`sm: 56px`, `xl: 60px`, `2xl: 64px`), bottom border `rgba(0,105,184,0.35)`, shadow `0 12px 36px rgba(0,0,0,0.45)`.
  - Active link underline: `2px` bar in `#009EAD`.
  - Dropdown panel: `bg-[#08121E]/98`, `border-[#0069B8]/40`, `rounded-[6px]`, `shadow-[0_18px_48px_rgba(0,0,0,0.65)]`, active item `bg-[#0069B8]/25 text-[#33B1BD]`.
- **Footer:** `bg-[#08121E]`, top border `1px solid rgba(0,158,173,0.35)`, heading `#FFFFFF` (`12px uppercase tracking-[0.12em]`), links `#99C3E3` → hover `#33B1BD`, dividers `rgba(255,255,255,0.25)`, copyright `#66A5D4`.

### C. Cards, Icon Badges & Dividers
- **Border Radii:** `3px` micro tags · `4px` buttons/pills/tabs · `5px`–`6px` icon badges, inputs, dropdowns, hairline grids · `8px` feature cards · `10px`–`12px` media frames, banners, closing CTA card, ticket credential.
- **Card Signature Accent Bar:**
  - Feature cards & media frames: `3px` bar `linear-gradient(to right, #0069B8, #009EAD)` (on feature cards, scales from `scale-x-0` → `scale-x-100` on hover).
  - Hero/CTA banner top accent: `3px` tri-brand bar `linear-gradient(to right, #0069B8, #009EAD, #F15928)`.
  - Inner Hero bottom hairline: `2px` bar `linear-gradient(to right, #0069B8, rgba(0,158,173,0.65), transparent)`.
- **Icon Badge (`40px–44px` square, `rounded-[4px]`–`rounded-[6px]`):**
  - On light surface: `bg-[#E5F0F8] border-[#CCE1F1] text-[#0069B8]` → hover `bg-[#0069B8] border-[#0069B8] text-white` (or `#009EAD` on sector pills).
  - On dark surface: `bg-[#009EAD]/18 border-[#009EAD]/45` with pure white icons (`brightness-0 invert`) → hover `bg-[#009EAD]`.
- **Hairline Grid Layout (Stats, Audience, Logo Walls):** Container `border border-[#CCE1F1] bg-[#CCE1F1] gap-px rounded-[6px] overflow-hidden` with solid white/tint cells inside.

### D. Dark Form System (Borderless Full-Width)
- **Container:** Transparent, full-width, no outer card box/border.
- **Field Label:** `13.5px`, `font-weight: 600`, `#E2E8F0`, `margin-bottom: 8px`; required asterisk `*` inline in `#F15928`.
- **Inputs / Selects / Textareas:**
  - Background: `rgba(0, 42, 74, 0.45)` → focus `rgba(0, 63, 110, 0.55)`
  - Border: `1px solid rgba(204, 225, 241, 0.22)` → focus `#009EAD` + `box-shadow: 0 0 0 1px #009EAD`
  - Text: `#FFFFFF`, placeholder `rgba(203, 213, 225, 0.45)`, `min-height: 48px`, `padding: 12px 16px`, `border-radius: 6px`, `font-size: 14.5px`
  - Select chevron stroke: `#009EAD`; `<option>` background: `#08121E`
- **Checkboxes / Radios:** `17px × 17px`, `accent-color: #009EAD`, left-aligned flex-row beside `#CCE1F1` / `#D4DCE8` label.
- **Validation Error:** `#F79B7E`, `12.5px`, `font-weight: 500`.
- **Submit Button:** `#F15928` (hover `#C14720`), `#FFFFFF`, `15px`, `font-weight: 700`, `min-height: 50px`, `padding: 13px 36px`, `rounded-[4px]`, `box-shadow: 0 12px 28px rgba(241, 89, 40, 0.28)`.

---

## 6. Layout, Motion, Accessibility & Brand Textures

### Layout & Spacing Rhythm
- **Max Content Container:** `max-w-[1320px]` (`max-w-[1400px]` for multi-card speaker stages) with horizontal padding `px-4 sm:px-8 lg:px-10`.
- **Section Vertical Padding:** Compact corporate cadence `py-10 sm:py-12 lg:py-14` (`py-9 sm:py-11 lg:py-12` on closing CTA bands).
- **Anchor Offset (`section[id]`):** `scroll-margin-top: 88px` (`100px` ≥ `1024px`, `112px` ≥ `1280px`).

### Signature Gradients & Unified Dark Backdrop
- **Unified Dark Section Backdrop (`DarkBrandBackdrop` — applied across all dark sections, forms, organizer & footer):**
  ```css
  background-color: #08121E;
  /* Layer 1: DigitalPulsePatternBg (theme="dark", opacity: 0.14, mix-blend-mode: screen) */
  /* Layer 2: Ambient Brand Glow */
  background-image:
    radial-gradient(65% 70% at 88% 18%, rgba(0, 105, 184, 0.24), transparent 68%),
    radial-gradient(45% 55% at 12% 85%, rgba(0, 158, 173, 0.14), transparent 64%);
  ```
- **Hero Directional Readability Scrim (Desktop):**
  ```css
  background:
    radial-gradient(68% 76% at 32% 54%, rgba(8, 18, 30, 0.68) 0%, rgba(8, 18, 30, 0.34) 56%, rgba(8, 18, 30, 0) 100%),
    linear-gradient(92deg, rgba(8, 18, 30, 0.94) 0%, rgba(8, 18, 30, 0.88) 42%, rgba(8, 18, 30, 0.68) 64%, rgba(8, 18, 30, 0.34) 80%, rgba(8, 18, 30, 0.10) 100%),
    linear-gradient(180deg, rgba(8, 18, 30, 0.42) 0%, rgba(8, 18, 30, 0) 20%, rgba(8, 18, 30, 0) 76%, rgba(8, 18, 30, 0.56) 100%);
  ```
- **Dark Stage Radial Glaze (Speakers / Video Dark Sections):**
  ```css
  background: radial-gradient(85% 65% at 50% 16%, rgba(0, 105, 184, 0.56) 0%, rgba(0, 42, 74, 0.78) 54%, rgba(8, 18, 30, 0.94) 100%);
  ```
- **Credential Stub Gradient:** `linear-gradient(180deg, #0069B8 0%, #003F6E 100%)`.

### Motion & Accessibility
- **Primary Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-executive`), standard reveal durations `0.56s`–`0.70s` (`y: 24–36px`).
- **Focus Ring (WCAG 2.2):** `:focus-visible { outline: 2px solid #009EAD; outline-offset: 3px; }`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` collapses transitions/animations to `0.01ms` and disables smooth scroll.

### Optional Brand Graphic Overlays (`public/images/brand/*`)
Apply decorative vector accents at subtle `10%–26%` opacity with `mix-blend-screen` on dark surfaces and radial edge feathering (`mask-image`) so foreground copy always stays primary:
- `vortex-extended.svg` (`opacity: 0.22–0.26`, hero top-right anchor)
- `vortex-element.svg` (`opacity: 0.14–0.18`, inner hero accent)
- `digital-pulse.svg` (`opacity: 0.13–0.18`, corner resonance rings)
- `digital-pulse-pattern-light.svg` (`opacity: 0.045` on light sections) / `digital-pulse-pattern-dark.svg` (`opacity: 0.14` in `DarkBrandBackdrop`)
- `data-vortex-pattern.svg` (`opacity: 0.08–0.14`, subtle geometric tile background)
- `.brand-micro-texture-light` (`#0069B8` at `14%`, applied at `opacity: 0.12` on light sections) / `.brand-micro-texture-dark` (`#66C5CE` at `11%`) — `24px × 24px` vertical micro-linear SVG texture.

---

## 7. Portable JSON Design Tokens (For Non-Tailwind / Multi-Platform Reuse)

```json
{
  "brand": {
    "ratio": { "sovereignBlue": "80%", "signalTeal": "15%", "pulseOrange": "5%" }
  },
  "colors": {
    "sovereign": {
      "900": "#002A4A", "800": "#003F6E", "700": "#005493", "500": "#0069B8",
      "400": "#3387C6", "300": "#66A5D4", "200": "#99C3E3", "100": "#CCE1F1",
      "50": "#E5F0F8", "0": "#F2F7FB"
    },
    "teal": {
      "900": "#003F45", "800": "#005F68", "700": "#007E8A", "500": "#009EAD",
      "400": "#33B1BD", "300": "#66C5CE", "200": "#99D8DE", "100": "#CCECEF", "0": "#E5F5F7"
    },
    "pulse": {
      "900": "#602410", "800": "#913518", "700": "#C14720", "500": "#F15928",
      "400": "#F47A53", "300": "#F79B7E", "200": "#F9BDA9", "100": "#FCDED4", "0": "#FEEEE9"
    },
    "neutral": {
      "midnightCore": "#08121E",
      "cloudWhite": "#F7F9FC",
      "white": "#FFFFFF",
      "slateBody": "#334A63",
      "slateMuted": "#475D75",
      "darkFormLabel": "#E2E8F0",
      "darkFormOption": "#D4DCE8"
    }
  },
  "typography": {
    "displayFont": "Space Grotesk",
    "bodyFont": "Plus Jakarta Sans",
    "scale": {
      "h1": { "size": "clamp(2.125rem, 1.45rem + 2.2vw, 3.5625rem)", "weight": 700, "lineHeight": 1.15, "letterSpacing": "-0.025em" },
      "h2": { "size": "clamp(1.875rem, 1.35rem + 1.8vw, 3rem)", "weight": 700, "lineHeight": 1.2, "letterSpacing": "-0.025em" },
      "h3": { "size": "clamp(1.5rem, 1.15rem + 1.2vw, 2.5rem)", "weight": 700, "lineHeight": 1.2, "letterSpacing": "-0.02em" },
      "body": { "size": "15.5px", "weight": 400, "lineHeight": 1.68, "letterSpacing": "0" },
      "eyebrow": { "size": "11.5px", "weight": 700, "lineHeight": 1.2, "letterSpacing": "0.14em", "transform": "uppercase" }
    }
  },
  "motion": {
    "easeExecutive": "cubic-bezier(0.22, 1, 0.36, 1)"
  },
  "radius": {
    "tag": "3px",
    "button": "4px",
    "input": "6px",
    "card": "8px",
    "feature": "10px",
    "credential": "12px"
  }
}
```

---

## 8. How to Apply This Spec to a New Website

Copy `BRAND_GUIDELINES.md` into your new project and paste this prompt into Antigravity (or any design/dev workflow):

> Read `BRAND_GUIDELINES.md` and apply its exact color tokens (`80% Sovereign Blue #0069B8` · `15% Signal Teal #009EAD/#33B1BD` · `5% Pulse Orange #F15928`, `#08121E` Midnight Core, `#F7F9FC` Cloud White), typography (`Space Grotesk` for display/headings/KPIs + `Plus Jakarta Sans` for body/UI/eyebrows), modular type scale, button hierarchy, card/border/shadow tokens, and surface contrast pairings across every section of this new website.
