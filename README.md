# RICHA CO EXPORTS — Fabric Lay Height Monitoring & Cutting Productivity System

A production-ready Next.js 14 + TypeScript dashboard for the Cutting Department,
built to read **live sensor data directly from your ThingSpeak channel** — no
backend or database required.

## What's included

- **Live ThingSpeak integration** — polls `https://api.thingspeak.com` every 5s
  (configurable), with automatic reconnect, response-time tracking, and a
  staleness watchdog. Channel ID and Read API key are pre-filled from your
  spec and editable from **Settings → ThingSpeak**.
- **Dashboard** — 12+ KPI cards, 4 circular gauges, a live animated 3D fabric
  stack (Three.js) driven by the sensor's height reading, and 4 live charts
  (height / layers / productivity / efficiency vs. time).
- **Live Monitoring** — full sensor field readout plus a rule-based **AI
  Insights** panel (productivity trend, idle operators, slow spread rate,
  completion ETA, sensor sanity checks).
- **Analytics** — hourly output, table-status breakdown, operator leaderboard.
- **Cutting Tables** & **Operators** — full CRUD (add / edit / duplicate /
  delete / search / filter), persisted to `localStorage`.
- **Reports** — Daily / Weekly / Monthly / Shift / Operator / Table / Sensor
  reports, exportable as **PDF, Excel (.xlsx), and CSV**.
- **History** — query any date range directly from ThingSpeak and export it.
- **Alerts** — notification center + toasts, auto-triggered on disconnects,
  stale data, max-height reached, and low productivity.
- **Calibration** — a 4-step wizard for reference distance, max height, layer
  thickness, and fabric offset.
- **Sensor Health** — connection uptime, response time, WiFi/cloud status.
- **Settings** — every value in the system (company name, field mapping,
  targets, shift timings, alert thresholds, theme) is editable and persists.
- **Login** — animated sign-in screen (local session only — see Security note).
- **Dark / light mode**, fully responsive, glassmorphism industrial-luxury UI.

## Field mapping

By default the ThingSpeak fields are mapped as:

| Field | Meaning |
|---|---|
| field1 | Ultrasonic distance (cm) |
| field2 | Lay height (cm) |
| field3 | Number of layers |
| field4 | Fabric GSM |
| field5 | Productivity |
| field6 | Efficiency |
| field7 | Spread speed |
| field8 | Reserved |

Change this anytime from **Settings → ThingSpeak → Field mapping** — the whole
app re-reads live data through this mapping, so no code changes are needed.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll be redirected to the login screen. Any
username/password combination signs you in (there is no real auth backend by
design — see Security note below).

To build for production:

```bash
npm run build
npm start
```

## Security note — please read before deploying

This build focuses on the **monitoring/analytics UI** you asked for. Two
things are intentionally left open and should be addressed before this goes
on a real network:

1. **Login is local-only.** It stores a session flag in `localStorage` and
   does not verify credentials against any server. Wire it up to your real
   auth provider (or at minimum an API route) before relying on it to
   restrict access.
2. **The ThingSpeak Read API key is visible in the browser.** Any client-side
   app that calls ThingSpeak directly will expose the read key in network
   requests — this is normal for ThingSpeak's public-read model, but if the
   channel should be private, proxy the requests through a small server route
   instead of calling `api.thingspeak.com` from the browser.

## Not implemented (flagged as "Future Features" in the brief)

Camera/QR/RFID/barcode integration, multi-factory support, and full
role-based access control (Admin/Supervisor/Operator permission levels) are
structured for but not wired up — the Settings and layout are built so
they can be added without restructuring the app.

## Tech stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Recharts · Three.js ·
Lucide Icons · jsPDF + autotable · SheetJS (xlsx)
