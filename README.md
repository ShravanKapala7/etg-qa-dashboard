# ETG QA Hub — Diff Analysis Dashboard

A web dashboard for your QA team to browse code diff reports, review impacted components, and track test case execution across ETG builds.

---

## Deploy to Vercel (free, ~5 minutes)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up (free).

### Step 2 — Create a new repository
1. Click the **+** icon (top right) → **New repository**
2. Name it: `etg-qa-dashboard`
3. Set to **Private** (recommended for internal tools)
4. Click **Create repository**

### Step 3 — Upload the project files
**Option A — GitHub Desktop (easiest for Windows users):**
1. Download GitHub Desktop from https://desktop.github.com
2. Clone your new repository to your machine
3. Copy all files from this folder into the cloned folder
4. In GitHub Desktop: write a commit message → click **Commit to main** → **Push origin**

**Option B — Command line:**
```bash
cd etg-qa-dashboard
git init
git remote add origin https://github.com/YOUR_USERNAME/etg-qa-dashboard.git
git add .
git commit -m "Initial ETG QA dashboard"
git branch -M main
git push -u origin main
```

### Step 4 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account (free)
2. Click **Add New Project**
3. Select your `etg-qa-dashboard` repository
4. Leave all settings as default — Vercel auto-detects React
5. Click **Deploy**

Vercel will build and deploy. In ~2 minutes you'll get a live URL like:
```
https://etg-qa-dashboard.vercel.app
```

Share this URL with your QA team. Done.

---

## How it works

### Adding new diff reports
When Claude generates a new diff report (e.g. Config Drop 018→019), the updated `src/data/reports.js` file will be provided. You:
1. Replace the `reports.js` file in your GitHub repo
2. Vercel auto-deploys in ~60 seconds
3. The new drop appears in the dashboard immediately

### Test case status tracking
QA engineers update test case statuses (Pending / Pass / Fail / Blocked) directly in the dashboard. Status is saved per-browser using localStorage — no backend needed.

### Components
- **Config** — ETS config diffs
- **Server** — ETS server code diffs
- **Reports** — Reporting module diffs
- **Dealer Terminal** — DT application diffs
- **Central Display** — CD application diffs

---

## Local development (optional)

If you want to run it locally before deploying:

```bash
# Make sure Node.js is installed (https://nodejs.org)
npm install
npm start
```

Opens at http://localhost:3000

---

## Project structure

```
etg-qa-dashboard/
  src/
    App.js                  — main layout and state
    index.js                — entry point
    index.css               — global styles
    data/
      reports.js            — all diff reports data (update this each drop)
    components/
      Sidebar.js            — left navigation
      DropDetail.js         — tabbed detail panel
      DiffView.js           — diff summary tab
      ImpactView.js         — impact analysis tab
      TestCaseView.js       — test cases with status tracking
  public/
    index.html
  vercel.json               — Vercel deployment config
  package.json
```
