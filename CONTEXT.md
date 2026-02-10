# WCorp Women's VC Dashboard — Full Context Document

> Everything needed to pick up where we left off.

---

## 1. What This Project Is

A **public-facing dashboard** that tracks UK venture capital investment into **all-female-founded teams** (100% female directors) in real-time, compared against total UK VC investment.

**The problem**: Only 2% of UK VC goes to all-female-founded teams (British Business Bank, "Investing in Women Code" 2025 report).

**The goal**: Track this figure publicly and push it from 2% → 3% within one year.

**Live URL**: https://womens-vc-dashboard.vercel.app
**GitHub**: (push pending — run the git commands above)

---

## 2. What's Built (Current State)

### Frontend: COMPLETE (with mock data)
- Next.js 16 App Router + TypeScript + Tailwind CSS
- Recharts for charts, Framer Motion for animations
- WCorp-branded design (deep teal `#003d50`, gold `#856c2e`, sharp corners, 4px borders)
- Deployed to Vercel

### Components built:
| Component | File | Purpose |
|-----------|------|---------|
| Hero | `src/app/page.tsx` | "The Funding Gap" headline with 2p/£1 callout |
| Tower Visualization | `src/components/dashboard/TowerVisualization.tsx` | Two animated bars: Total VC (tall) vs Female-Founded (tiny) |
| Percentage Tracker | `src/components/dashboard/PercentageTracker.tsx` | Horizontal progress bar from 2% baseline → 3% goal |
| Stats Bar | `src/components/dashboard/StatsBar.tsx` | 4 metric cards (total invested, female invested, deal counts) |
| Timeline Chart | `src/components/dashboard/TimelineChart.tsx` | Area chart: female-founded % over time with baseline/goal reference lines |
| Deal Stage Breakdown | `src/components/dashboard/DealStageBreakdown.tsx` | Horizontal bars by Seed/Series A-E showing female share |
| Recent Deals | `src/components/dashboard/RecentDeals.tsx` | Table of latest all-female-founded VC deals |
| Animated Number | `src/components/ui/AnimatedNumber.tsx` | Count-up animation for numbers |
| ClientOnly | `src/components/ui/ClientOnly.tsx` | Prevents Recharts/Framer Motion SSR hydration flash |
| Header / Footer | `src/components/layout/Header.tsx`, `Footer.tsx` | WCorp branded with teal + gold |

### Data layer: MOCK (needs to be swapped for real)
- `src/lib/mock-data.ts` — 28 realistic mock VC deals (7 female-founded, 21 non-female)
- Generates daily snapshots from Jan 1 – Feb 6, 2026
- Final mock percentage: ~2.0% (matching the real-world baseline)
- Data access functions (`getLatestSnapshot()`, `getHistoricalSnapshots()`, etc.) designed to be swapped for Supabase queries

### Backend: NOT YET BUILT
- Supabase project: NOT created yet
- MNAi API integration: NOT built yet (waiting on API endpoint details)
- Data pipeline Edge Function: NOT built yet
- pg_cron scheduling: NOT set up yet

---

## 3. What Needs to Be Built Next

### Step 1: Get MNAi API Details (USER ACTION)
Email MNAi (sales@mnai.tech) or check DaaS account and confirm:
- Which endpoint returns VC deals? (deal date, amount GBP, stage, company number)
- Which endpoint returns company officers/directors with gender?
- Can you filter by deal type = VC only? (exclude angels)
- API base URL and auth method (API key header? Bearer token?)
- Rate limits

### Step 2: Set Up Supabase
- Create a Supabase project
- Run migrations (schema is designed, see Section 5 below)
- Tables: `vc_deals`, `company_founders`, `daily_snapshots`, `pipeline_runs`, `site_config`
- RLS: Public read-only on `daily_snapshots`, `vc_deals`, `site_config`

### Step 3: Build Data Pipeline
- `supabase/functions/sync-deals/index.ts` — Edge Function
- Fetches new VC deals from MNAi since last sync
- For each deal: looks up company officers, checks if 100% female founding team
- Upserts to `vc_deals`, computes `daily_snapshots`
- Triggers Next.js ISR revalidation webhook

### Step 4: Wire Frontend to Supabase
- Create `src/lib/supabase/client.ts` (browser) and `server.ts` (RSC)
- Create `src/lib/supabase/queries.ts` (typed queries)
- Swap mock data imports in `page.tsx` for Supabase query calls
- Add ISR revalidation (`export const revalidate = 3600`)

### Step 5: Set Up Scheduling
- `pg_cron` triggers Edge Function daily at 6 AM UTC
- ISR revalidation webhook: `src/app/api/revalidate/route.ts`

### Step 6: Environment Variables (Vercel)
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
MNAI_API_KEY=your-key
MNAI_BASE_URL=https://api.regulationtechnologies.com/v1
REVALIDATION_SECRET=xxx
```

---

## 4. Database Schema (Ready to Run)

```sql
-- vc_deals: Individual VC deals since Jan 1, 2026
CREATE TABLE vc_deals (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  mnai_deal_id      TEXT UNIQUE NOT NULL,
  company_number    TEXT NOT NULL,
  company_name      TEXT NOT NULL,
  deal_date         DATE NOT NULL,
  amount_gbp        BIGINT NOT NULL,  -- stored in PENCE
  stage             TEXT NOT NULL CHECK (stage IN (
                      'seed', 'series_a', 'series_b', 'series_c',
                      'series_d', 'series_e_plus', 'other'
                    )),
  investors         JSONB DEFAULT '[]',
  is_all_female_founded BOOLEAN NOT NULL DEFAULT FALSE,
  founder_count     INTEGER,
  female_founder_count INTEGER,
  ingested_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_deals_date ON vc_deals(deal_date);
CREATE INDEX idx_deals_female ON vc_deals(is_all_female_founded);
CREATE INDEX idx_deals_date_female ON vc_deals(deal_date, is_all_female_founded);

-- company_founders: Cached gender data per company officer
CREATE TABLE company_founders (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_number    TEXT NOT NULL,
  officer_id        TEXT NOT NULL,
  name              TEXT NOT NULL,
  gender            TEXT NOT NULL CHECK (gender IN ('male', 'female', 'unknown')),
  role              TEXT NOT NULL,
  appointed_date    DATE,
  resigned_date     DATE,
  last_verified_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(company_number, officer_id)
);

-- daily_snapshots: Pre-computed daily aggregates
CREATE TABLE daily_snapshots (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  snapshot_date     DATE UNIQUE NOT NULL,
  total_vc_amount_gbp       BIGINT NOT NULL DEFAULT 0,
  female_vc_amount_gbp      BIGINT NOT NULL DEFAULT 0,
  total_deal_count          INTEGER NOT NULL DEFAULT 0,
  female_deal_count         INTEGER NOT NULL DEFAULT 0,
  female_percentage         NUMERIC(5,2) NOT NULL DEFAULT 0.00,
  daily_total_amount_gbp    BIGINT NOT NULL DEFAULT 0,
  daily_female_amount_gbp   BIGINT NOT NULL DEFAULT 0,
  daily_total_count         INTEGER NOT NULL DEFAULT 0,
  daily_female_count        INTEGER NOT NULL DEFAULT 0,
  computed_at               TIMESTAMPTZ DEFAULT NOW()
);

-- pipeline_runs: Audit log
CREATE TABLE pipeline_runs (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  started_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at      TIMESTAMPTZ,
  status            TEXT NOT NULL CHECK (status IN ('running', 'success', 'failed')),
  deals_fetched     INTEGER DEFAULT 0,
  deals_inserted    INTEGER DEFAULT 0,
  deals_updated     INTEGER DEFAULT 0,
  error_message     TEXT,
  metadata          JSONB DEFAULT '{}'
);

-- site_config: Configurable values
CREATE TABLE site_config (
  key               TEXT PRIMARY KEY,
  value             JSONB NOT NULL,
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_config (key, value) VALUES
  ('baseline_percentage', '2.0'),
  ('goal_percentage', '3.0'),
  ('tracking_start_date', '"2026-01-01"'),
  ('last_successful_sync', 'null');

-- RLS: Public read-only
ALTER TABLE daily_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE vc_deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read snapshots" ON daily_snapshots FOR SELECT USING (true);
CREATE POLICY "Public read deals" ON vc_deals FOR SELECT USING (true);
CREATE POLICY "Public read config" ON site_config FOR SELECT USING (true);
ALTER TABLE pipeline_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_founders ENABLE ROW LEVEL SECURITY;
```

---

## 5. Key Design Decisions

| Decision | Choice | Reasoning |
|----------|--------|-----------|
| Currency storage | Integer (pence) | Avoids floating-point errors |
| "Founder" definition | Active directors | Companies House has no formal "founder" field |
| Gender "unknown" | NOT counted as female | Conservative; matches BBB baseline methodology |
| Angel exclusion | Filter by deal type/stage | Only VC rounds count toward the percentage |
| Deduplication | `mnai_deal_id` UNIQUE | Pipeline is idempotent, safe to re-run |
| Officer caching | 30-day TTL in `company_founders` | Directors rarely change; reduces API calls |
| Rendering | ISR (hourly + on-demand webhook) | Data changes max 1x/day; static pages are fast |

---

## 6. WCorp Brand Rules

| Element | Spec |
|---------|------|
| Primary color | `#003d50` (deep teal) |
| Accent color | `#856c2e` (gold) |
| Positive/success | `#127059` (green) |
| Neutral background | `#e5ded0` (warm) |
| Secondary text | `#595959` (gray) |
| Border radius | **0px everywhere** (sharp corners) |
| Card borders | **4px solid** |
| Typography | Sans-serif, bold, institutional |
| Gradients | None |
| Shadows | None |

---

## 7. File Structure

```
womens-vc-dashboard/
├── CLAUDE.md                          # Project context for Claude
├── CONTEXT.md                         # This file
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout, metadata, fonts
│   │   ├── page.tsx                   # Main dashboard page
│   │   └── globals.css                # WCorp CSS variables
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── TowerVisualization.tsx  # Two towers side-by-side
│   │   │   ├── PercentageTracker.tsx   # 2% → 3% progress bar
│   │   │   ├── StatsBar.tsx            # Key metrics row
│   │   │   ├── TimelineChart.tsx       # Historical trend line
│   │   │   ├── DealStageBreakdown.tsx  # By Seed/Series A-E
│   │   │   ├── RecentDeals.tsx         # Latest female deals table
│   │   │   └── LastUpdated.tsx         # Data freshness
│   │   ├── ui/
│   │   │   ├── AnimatedNumber.tsx      # Count-up animation
│   │   │   └── ClientOnly.tsx          # SSR hydration wrapper
│   │   └── layout/
│   │       ├── Header.tsx              # WCorp header
│   │       └── Footer.tsx              # WCorp footer
│   ├── lib/
│   │   ├── mock-data.ts               # Mock deals + snapshots (SWAP FOR SUPABASE)
│   │   └── utils/
│   │       ├── format.ts              # Currency/number formatting
│   │       └── constants.ts           # Colors, baseline %, goal %
│   └── types/
│       └── dashboard.ts               # VcDeal, DailySnapshot, StageBreakdown
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 8. Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build (catches type errors)
npx vercel --yes     # Deploy to Vercel
```

---

## 9. Known Issues & Fixes

| Issue | Fix |
|-------|-----|
| Turbopack cache corruption (panic errors) | `rm -rf .next` and restart dev server |
| Recharts/Framer Motion flash on load | Wrapped in `ClientOnly` component |
| Port 3000 in use | Dev server auto-picks next available port |
| Chart shows single dot instead of line | Tightened Y-axis (0-4%), added visible dots, sampled every 3rd day |
| Parent directory renamed | Project is now at `/Users/zionkim/Desktop/Projects of Zion/Women's dashboard/womens-vc-dashboard` |

---

## 10. Data Source: MNAi

- **Company**: MNAi (mnai.tech) — UK's largest unified company data platform
- **Coverage**: 12.5M+ UK companies, 58M+ officers, VC/PE deal tracking
- **Gender data**: Maps every UK company director/shareholder by gender
- **API**: Data-as-a-Service (DaaS) — user has an account
- **Blocker**: Need exact API endpoint documentation to build the pipeline
- **Contact**: sales@mnai.tech / 020 3151 6624

---

## 11. Reference: British Business Bank Baseline

- **Report**: "Investing in Women Code" Annual Report 2025
- **Key stat**: 2% of all UK VC funding goes to all-female-founded teams
- **URL**: https://www.british-business-bank.co.uk/uk-vc-female-founders-report/
- **Methodology**: All active directors must be female; gender "unknown" ≠ female
