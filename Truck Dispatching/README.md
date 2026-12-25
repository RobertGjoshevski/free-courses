# Truck Dispatching Mastery — Interactive US Freight Course

An interactive, color-coded US Truck Dispatching course built with React, Vite, Tailwind CSS, Recharts, and custom editorial illustrations. Designed for zero-backend static hosting (GitHub Pages / `rgsoft.org`) with automatic `localStorage` progress persistence.

## Features
- **10 Color-Coded Modules (32 Lessons):** Foundations, Truck Equipment & Axle Weights, FMCSA/HOS/ELD, US Geography & Markets, Full Software Deep-Dive (DAT, Truckstop, 123Loadboard, Sylectus, Amazon Relay, Direct Broker Portals, TMS, ELD, Visibility), Daily Workflow & Rate Con Audits, Negotiation & Profit Maximization, Accounting/Factoring/Fraud, Getting Hired, and Independent Agency Scaling.
- **13 Interactive Simulators, Calculators & Charts:** Ecosystem Flow Lab, Axle Weight Simulator, HOS Split-Sleeper Simulator, US Market Map & Seasonal Rate Chart, Simulated DAT Load Board, Simulated TMS Dispatch Board, "Spot the 6 Traps" Rate Con Game, True-RPM & CPM Calculator, Live Branching Broker Negotiation Simulator, Factoring Cost Chart, Fraud Detector, Career Income Chart, and Agency Scaling Calculator.
- **10 Module Quizzes + 45-Question Final Certification Exam:** Instant explanations, 80% mastery pass gate, per-module Recharts analytics breakdown, and a printable PDF Certificate of Completion.
- **Zero-Backend Persistence:** Saves lessons, quiz scores, personal notes, bookmarks, dark mode, and certificate in `localStorage`, with JSON Export/Import backup.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```
Static output is generated in `./dist` using relative asset paths (`base: './'`), ready for either a root custom domain (`https://rgsoft.org/`) or a subpath (`https://rgsoft.org/truck-dispatching/`).

## Deploy to GitHub Pages (`rgsoft.org`)
1. Push this repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages → Build and deployment** and set Source to **GitHub Actions** (the included `.github/workflows/deploy.yml` builds and deploys automatically).
3. If hosting on a custom domain or subdomain (e.g., `dispatch.rgsoft.org` or `rgsoft.org`), enter it under **Custom domain** in GitHub Pages settings (or add a `public/CNAME` file containing your domain) and point your DNS `CNAME` / `A` records to GitHub Pages.
