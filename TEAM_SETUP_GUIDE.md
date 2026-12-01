# Team Setup & Collaboration Guide
**Project:** World AI Show | Healthcare and Life Sciences | Dubai 2027  
**Repository:** https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027

This guide explains how to set up this project on your own computer using **your own GitHub account** and **your own Antigravity account**, and how we collaborate safely on the same codebase.

---

## 1. Prerequisites (One-Time Setup)

Make sure you have the following installed and ready:

1. **Git:** Download from https://git-scm.com/downloads  
   *(Verify in PowerShell/Terminal: `git --version`)*
2. **Node.js (v20 LTS recommended):** Download from https://nodejs.org/  
   *(Verify in PowerShell/Terminal: `node -v`)*
3. **Your own GitHub account:** https://github.com
4. **Antigravity:** Installed and signed into **your own Antigravity account**.

---

## 2. First-Time Project Setup

### Step 1: Accept the GitHub Invitation
1. Check your email (or visit https://github.com/notifications) for the invitation to **`Trescon-Events / World-AI-Show-Dubai-Healthcare-2027`**.
2. Click **Accept invitation** (you need **Write** access before cloning and pushing).

### Step 2: Configure Your Git Identity (Once per Computer)
Open PowerShell / Terminal and run these two commands using **your GitHub email**:
```powershell
git config --global user.name "Your Full Name"
git config --global user.email "your-github-email@example.com"
```

### Step 3: Clone the Project
Choose a clean folder on your PC (for example `C:\Projects`) and clone the repository:
```powershell
mkdir C:\Projects
cd C:\Projects
git clone https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027.git
cd World-AI-Show-Dubai-Healthcare-2027
```
> When the GitHub sign-in popup appears, click **Sign in with your browser** and sign in with **your own GitHub account**.

### Step 4: Install Dependencies & Run Locally
```powershell
npm ci
npm run dev
```
Open your browser and visit:
```text
http://localhost:3000/dubai/healthcare/
```
> **Important:** Always include `/dubai/healthcare/` in the URL. Because `basePath` is set to `/dubai/healthcare`, opening plain `http://localhost:3000/` will show a 404 page.

### Step 5: Open the Project in Antigravity
1. Open **Antigravity** (signed into your own account).
2. Under **Projects** in the left sidebar, open/add the folder:
   `C:\Projects\World-AI-Show-Dubai-Healthcare-2027`
3. Start your first chat with this prompt:
   > *"Read `AGENTS.md` and `HANDOFF.md` in full so you know all project conventions and current status."*

---

## 3. Daily Teamwork Workflow

> **Heads-up on Deployments:** Every push or merge to `main` automatically runs GitHub Actions (`.github/workflows/deploy.yml`) and updates the live GitHub Pages preview. Always verify `npm run build` passes before pushing to `main`.

### Option A: Working at Different Times (Simple)
1. **Before starting any work — Pull latest changes:**
   ```powershell
   git pull
   ```
   *(Or tell Antigravity: **"Pull the latest changes from GitHub and read `HANDOFF.md`."**)*
2. **Make your edits** in Antigravity and check them at `http://localhost:3000/dubai/healthcare/`.
3. **Verify the static export builds cleanly:**
   ```powershell
   npm run build
   ```
4. **Update `HANDOFF.md`**, then commit and push:
   ```powershell
   git add .
   git commit -m "Short clear description of your change"
   git push
   ```

### Option B: Working at the Same Time (Recommended — Safe Branch Workflow)
If two people are working on the website simultaneously, each person works on their own branch so edits never overwrite each other:

1. **Create your task branch from the latest `main`:**
   ```powershell
   git checkout main
   git pull
   git checkout -b yourname/short-task-name
   ```
   *(Example: `git checkout -b alex/speakers-update`)*
2. **Make your edits**, update `HANDOFF.md`, and verify with `npm run build`.
3. **Commit and push your branch:**
   ```powershell
   git add .
   git commit -m "Update speakers section"
   git push -u origin yourname/short-task-name
   ```
4. **Merge via Pull Request on GitHub:**
   * Open https://github.com/Trescon-Events/World-AI-Show-Dubai-Healthcare-2027
   * Click **Compare & pull request** → review the changes → **Create pull request** → **Merge pull request**.
5. **Return to `main` and pull the merged code:**
   ```powershell
   git checkout main
   git pull
   ```

---

## 4. Keeping Both Antigravity Accounts in Sync

Antigravity chat histories stay private to each person's account. Instead of sharing chats, we share context through three files inside the repository:

| File | Purpose |
| :--- | :--- |
| **`AGENTS.md`** | Authoritative project conventions, stack, HubSpot IDs, and rules (auto-read by Antigravity). |
| **`GEMINI.md`** | Quick summary mirror for Gemini/Antigravity. |
| **`HANDOFF.md`** | What is completed, key decisions, and next steps — **update this before pushing!** |

### Handy Prompts to Use in Antigravity
* **Starting a session:**
  > *"Pull the latest changes from GitHub, read `AGENTS.md` and `HANDOFF.md`, and summarize the current status."*
* **Finishing a session:**
  > *"Run `npm run build` to verify there are no errors, update `HANDOFF.md` with what we changed today, commit my changes, and push to GitHub."*

---

## 5. Key Project Rules (Quick Reference)

* **Base Path:** Every internal link and asset path must start with `/dubai/healthcare/`.
* **UK English:** Use UK spelling everywhere (`programme`, `personalised`, `organisation`, `maximise`, `analyse`, `centre`, `"Organised by Trescon"`).
* **No Public Pricing:** Never display sponsorship pricing on the public website.
* **Clean Commits:** Never commit `node_modules/`, `.next/`, `out/`, or `.env` files (already excluded by `.gitignore`).

---

## 6. Quick Troubleshooting

* **Getting a 404 at `http://localhost:3000/`?**  
  Open `http://localhost:3000/dubai/healthcare/` instead.
* **`Permission denied` or `403` when cloning/pushing?**  
  Confirm you accepted the GitHub collaborator email invite, have **Write** access, and signed in with the invited GitHub account.
* **Merge conflict during `git pull`?**  
  Do **not** force-push (`git push --force`). Ask Antigravity: *"Help me resolve these Git merge conflicts safely."*
