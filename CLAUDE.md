# WCorp Women's VC Dashboard

## What is this?
A public dashboard tracking UK venture capital investment into all-female-founded teams. Only 2% of UK VC goes to female founders — this dashboard tracks progress toward a 3% goal.

**Live site**: https://womens-vc-dashboard.vercel.app

## Tech Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- Recharts + Framer Motion for visualizations
- Supabase (planned) + Vercel (hosting)
- Currently using mock data (`src/lib/mock-data.ts`)

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build (catches type errors)
- `npx vercel --yes` — deploy to Vercel

## WCorp Brand Rules
- Primary: `#003d50` (deep teal) | Accent: `#856c2e` (gold) | Positive: `#127059` (green)
- Neutral: `#e5ded0` (warm), `#595959` (gray)
- **0px border-radius everywhere** — sharp corners only
- **4px solid borders** on cards and content blocks
- Sans-serif, bold, institutional typography
- No gradients, no soft shadows, no rounded corners

## Architecture
```
src/
├── app/page.tsx              # Main dashboard page
├── components/dashboard/     # TowerVisualization, PercentageTracker, StatsBar, TimelineChart, RecentDeals
├── components/ui/            # AnimatedNumber, ClientOnly
├── components/layout/        # Header, Footer
├── lib/mock-data.ts          # Mock VC deals + daily snapshots (swap for Supabase later)
├── lib/utils/                # format.ts, constants.ts
└── types/dashboard.ts        # VcDeal, DailySnapshot, StageBreakdown types
```

## Key Patterns
- Wrap Recharts and Framer Motion components in `ClientOnly` to prevent SSR hydration flash
- Currency stored in pence (integer) to avoid floating-point errors
- Mock data layer designed to be swapped for Supabase queries without changing components

## Data Source
- **MNAi** (mnai.tech) — UK's largest unified company data platform
- API integration NOT YET BUILT — waiting on endpoint details
- "All-female-founded" = 100% of active directors are female
- VC only (no angel investment)
- Tracking from January 1, 2026
- Baseline: 2% (British Business Bank, Investing in Women Code 2025)

## Known Issues
- Turbopack can crash with cache corruption — fix: `rm -rf .next` and restart
- Dev server may grab different ports if 3000 is in use
