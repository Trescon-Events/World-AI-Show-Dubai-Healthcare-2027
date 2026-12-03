# Onboarding & Collaboration Guide for Nic
**Project:** World AI Show | Healthcare and Life Sciences | Dubai 2027  
**GitHub Repository:** https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027  
**Live GitHub Pages Preview:** https://trescon-events.github.io/World-AI-Show-Dubai-Healthcare-2027/  
**Production URL:** https://worldaishow.com/dubai/healthcare/

Welcome to the project, Nic! Since you have already accepted the GitHub repository invitation, follow the steps below to get the project running on your computer and collaborate smoothly with Lohith using your own GitHub and Antigravity accounts.

---

## 1. One-Time Prerequisites

Make sure you have these installed on your computer:

1. **Git:** https://git-scm.com/downloads  
   *(Check in Terminal / PowerShell: `git --version`)*
2. **Node.js (v20 LTS recommended):** https://nodejs.org/  
   *(Check in Terminal / PowerShell: `node -v`)*
3. **Antigravity:** Installed and signed in with **your own Antigravity account**.

---

## 2. One-Time Setup on Your Computer

### Step 1: Set Your Git Name & Email
Open **PowerShell** (Windows) or **Terminal** (macOS) and run these commands using **your GitHub name and email**:

```bash
git config --global user.name "Nic"
git config --global user.email "your-github-email@example.com"
```

### Step 2: Clone the Repository
Pick a clean folder on your computer and clone the project:

**Windows (PowerShell):**
```powershell
mkdir C:\Projects
cd C:\Projects
git clone https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027.git
cd World-AI-Show-Dubai-Healthcare-2027
```

**macOS / Linux (Terminal):**
```bash
mkdir -p ~/Projects
cd ~/Projects
git clone https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027.git
cd World-AI-Show-Dubai-Healthcare-2027
```

> When the GitHub login prompt appears, click **Sign in with your browser** and log in with **your own GitHub account**.

### Step 3: Install Dependencies & Start the Local Preview
```bash
npm ci
npm run dev
```

Open your browser and go to:
```text
http://localhost:3000/dubai/healthcare/
```

> **Important:** Always include `/dubai/healthcare/` in the URL. Opening `http://localhost:3000/` alone will show a 404 page because the site uses `basePath: "/dubai/healthcare"`.  
> *(If port `3000` is already in use, run `npm run dev -- -p 3010` and open `http://localhost:3010/dubai/healthcare/`.)*

### Step 4: Open the Project in Antigravity
1. Open **Antigravity** (signed into your own account).
2. Open/add the cloned project folder (`World-AI-Show-Dubai-Healthcare-2027`).
3. Start your first chat with this prompt so Antigravity loads all conventions and current status:
   > *"Read `AGENTS.md` and `HANDOFF.md` in full, then summarise the current project state and rules."*

---

## 3. Daily Workflow (Collaborating With Lohith)

> **Important Deployment Note:** Every push or merge to `main` automatically runs GitHub Actions (`.github/workflows/deploy.yml`) and updates the live GitHub Pages preview. **Always run `npm run build` and verify zero errors before pushing or merging.**

### Recommended Workflow: Use Your Own Branch (Safe When Working at the Same Time)
Using branches ensures you and Lohith never overwrite each other's changes:

1. **Always start from the latest `main`:**
   ```bash
   git checkout main
   git pull
   ```
2. **Create a branch for your task** (prefix with `nic/`):
   ```bash
   git checkout -b nic/short-task-name
   ```
   *(Examples: `nic/update-speakers`, `nic/agenda-tweaks`, `nic/hero-polish`)*
3. **Make your edits** (manually or with Antigravity) and check them locally at `http://localhost:3000/dubai/healthcare/`.
4. **Update `HANDOFF.md`** with a short note of what you changed so Lohith's Antigravity stays in sync.
5. **Verify the static build passes cleanly:**
   ```bash
   npm run build
   ```
6. **Commit and push your branch:**
   ```bash
   git add .
   git commit -m "Short clear description of your change"
   git push -u origin nic/short-task-name
   ```
7. **Merge via Pull Request on GitHub:**
   - Open https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027
   - Click **Compare & pull request** → review the diff → **Create pull request** → **Merge pull request** (or ping Lohith to review & merge).
8. **Switch back to `main` and pull the merged result:**
   ```bash
   git checkout main
   git pull
   ```

### Simple Alternative (Only If Working One at a Time)
If you and Lohith confirm only one person is editing right now:
1. Run `git pull` before starting.
2. Edit → test locally → run `npm run build` → update `HANDOFF.md`.
3. `git add .` → `git commit -m "..."` → `git push`.
4. Ping each other once pushed so the other person pulls before editing.

---

## 4. Keeping Both Antigravity Accounts in Sync

Antigravity chats stay private to each person's account. We share context through repository files instead:

| File | What It Does |
| :--- | :--- |
| **`AGENTS.md`** | Standing project rules, stack, HubSpot IDs, and conventions (auto-read by Antigravity). |
| **`GEMINI.md`** | Quick summary mirror of `AGENTS.md`. |
| **`HANDOFF.md`** | Live status log of recent changes and what is true right now — **update before every push**. |
| **`brand/WAIS_Dubai_Healthcare_Specification.html`** | Authoritative event & content specification. |

### Copy-Paste Prompts for Antigravity
- **Starting a session:**
  > *"Pull the latest changes from `origin/main`, create a new branch `nic/<task-name>`, and read `AGENTS.md` and `HANDOFF.md`."*
- **Finishing a session:**
  > *"Run `npx tsc --noEmit` and `npm run build` to verify there are zero errors, update `HANDOFF.md` with today's changes, commit everything, and push my branch to GitHub."*

---

## 5. Key Project Rules to Always Follow

- **Base Path (`/dubai/healthcare/`):** Every internal link and asset path in `src/` must start with `/dubai/healthcare/`. Do **not** hardcode `/World-AI-Show-Dubai-Healthcare-2027` — GitHub Actions rewrites `/dubai/healthcare` automatically during deployment.
- **Design System (AI 2047 BrandBook V1.0):**
  - Palette: Sovereign Blue `#0069B8`, Signal Teal `#009EAD`, Pulse Orange `#F15928` (strictly `#FFFFFF` text on orange), Midnight Core `#08121E`, Raised Dark `#0D1B2E`, Cloud White `#F7F9FC`.
  - Fonts: `Space Grotesk` (headings) + `Plus Jakarta Sans` (body). No gradient text.
- **CTA Policy:**
  - Standard CTAs across the site are strictly **Book Tickets** (`/dubai/healthcare/attend/delegate/`) and **Enquire for Sponsorship** (`/dubai/healthcare/sponsorship-enquiry/`).
  - Header carries both **Book Tickets** and **Enquire for Sponsorship** in the same primary button style.
  - Speaker sections on the homepage and Speakers page keep **Apply to Speak** / Speaker Application CTAs.
  - **No General Enquiry CTAs** anywhere on the site.
- **UK English:** Always use UK spelling (`programme`, `personalised`, `organisation`, `maximise`, `analyse`, `standardised`, `optimisation`, `centre`, `"Organised by Trescon"`).
- **No Public Sponsorship Pricing:** Never display sponsorship pricing on the public website.
- **Clean Commits:** Never commit `node_modules/`, `.next/`, `out/`, or `.env` files (already ignored by `.gitignore`).

---

## 6. Quick Troubleshooting

- **Seeing `404` at `http://localhost:3000/`?**  
  Open `http://localhost:3000/dubai/healthcare/` instead.
- **Port `3000` already in use?**  
  Run `npm run dev -- -p 3010` and open `http://localhost:3010/dubai/healthcare/`.
- **`403` / `Permission denied` when pushing?**  
  Confirm Git is signed in with the exact GitHub account that accepted the invite (`Write` access on `Trescon-Events/World-AI-Show-Dubai-Healthcare-2027`).
- **Merge conflict when pulling or merging a PR?**  
  Do **not** run `git push --force`. Ask Antigravity: *"Help me resolve these Git merge conflicts safely without losing either set of changes."*
