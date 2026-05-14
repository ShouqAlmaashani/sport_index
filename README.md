# GYSRI Oman — Youth sports readiness dashboard

Arabic-first analytical prototype for comparing youth sports–related readiness indicators (Muscat and Salalah, with optional governorate context). Built for planning dialogue and innovation showcases—not as a substitute for official statistical releases.

## Objectives

- Present a weighted composite index with pillar breakdowns and time trends.
- Support strategic reading through rule-based insights and scenario-style projections.
- Demonstrate **integration-ready** access to **Oman Open Data**–style feeds with **stable offline fallback**.

## Features

- Executive-style dashboard with KPI grid, readiness spotlight, and analytical notes.
- Multi-chart analytics workspace (lines, bars, pie, comparison).
- Forecast bands and 2028 scenario strip (illustrative).
- In-country governorate comparison view.
- Optional live open-data probe via server route; UI remains usable if the probe fails.

## Tech stack

- **Next.js 14** (App Router), **React 18**, **TypeScript**
- **Tailwind CSS**, **Radix UI** primitives, **Framer Motion**
- **Recharts** for charts

## Open Data integration

1. Set `OMAN_OPEN_DATA_URL` in `.env.local` to a compatible JSON bundle URL (see `.env.example`).
2. The server attempts fetch + normalization; on any failure it **falls back** to `src/data/oman-open-data-mock.json`.
3. Charts and headline KPIs use **`src/data/gulf-youth-readiness.json`** so the demo stays stable without external services.

## Setup

```bash
npm install
cp .env.example .env.local   # optional; edit if you have a live dataset URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description           |
| -------------- | --------------------- |
| `npm run dev`  | Development server    |
| `npm run build`| Production build      |
| `npm run start`| Run production build  |
| `npm run lint` | ESLint                |

## Environment variables

| Variable              | Required | Description                                      |
| --------------------- | -------- | ------------------------------------------------ |
| `OMAN_OPEN_DATA_URL`  | No       | HTTPS URL to a compatible open-data JSON bundle |

## Analytical datasets (prototype)

Bundled JSON under `src/data/`:

- `gulf-youth-readiness.json` — city snapshots, historical series, illustrative forecasts, regional rows.
- `oman-open-data-mock.json` — cube-shaped mock used when live open data is unavailable.

Values are **illustrative** (moderate precision, non-linear trends) for stable UI and competition demos.

## Submission packaging

For a clean ZIP: include source, `public/`, `package.json`, `package-lock.json`, `README.md`, `.env.example`, and **exclude** `node_modules/`, `.next/`, `.env`, `.env.local`, and other entries listed in `.gitignore`. See `SUBMISSION_NOTES.md` and `FINAL_STATUS.md` (build/submission checklist).

## Build troubleshooting

If `npm run build` fails with **out-of-memory** during lint/type-check (common on machines with limited RAM or paging file), retry after increasing the Node heap, for example:

- **Windows (cmd):** `set NODE_OPTIONS=--max-old-space-size=8192 && npm run build`
- **PowerShell:** `$env:NODE_OPTIONS='--max-old-space-size=8192'; npm run build`

You can still run `npm run lint` separately on a smaller footprint when needed.
