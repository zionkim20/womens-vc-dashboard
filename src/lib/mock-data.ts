import type { VcDeal, DailySnapshot, DealStage, StageBreakdown } from '@/types/dashboard';

// Realistic mock VC deals for UK market, Jan 2026 onwards
// Total UK VC in 2025 was ~£12B. Monthly run rate ~£1B.
// 2% to all-female-founded teams = ~£20M/month
// Amounts are stored in PENCE (integer)

const MOCK_DEALS: VcDeal[] = [
  // === ALL-FEMALE-FOUNDED DEALS ===
  {
    id: '1', mnai_deal_id: 'MNAI-2026-0001', company_number: '14523891',
    company_name: 'Hertility Health', deal_date: '2026-01-05',
    amount_gbp: 1_200_000_00, stage: 'series_a', investors: ['Octopus Ventures', 'LocalGlobe'],
    is_all_female_founded: true, founder_count: 2, female_founder_count: 2,
  },
  {
    id: '2', mnai_deal_id: 'MNAI-2026-0014', company_number: '13876542',
    company_name: 'Aula Education', deal_date: '2026-01-10',
    amount_gbp: 800_000_00, stage: 'seed', investors: ['Kindred Capital'],
    is_all_female_founded: true, founder_count: 1, female_founder_count: 1,
  },
  {
    id: '3', mnai_deal_id: 'MNAI-2026-0031', company_number: '15234567',
    company_name: 'Kami Health', deal_date: '2026-01-14',
    amount_gbp: 350_000_00, stage: 'seed', investors: ['Ada Ventures'],
    is_all_female_founded: true, founder_count: 2, female_founder_count: 2,
  },
  {
    id: '4', mnai_deal_id: 'MNAI-2026-0048', company_number: '14987321',
    company_name: 'Bloom Money', deal_date: '2026-01-19',
    amount_gbp: 2_000_000_00, stage: 'series_b', investors: ['General Catalyst', 'Index Ventures'],
    is_all_female_founded: true, founder_count: 1, female_founder_count: 1,
  },
  {
    id: '5', mnai_deal_id: 'MNAI-2026-0067', company_number: '15678432',
    company_name: 'Pollen Tech', deal_date: '2026-01-24',
    amount_gbp: 450_000_00, stage: 'seed', investors: ['Female Founders Fund'],
    is_all_female_founded: true, founder_count: 3, female_founder_count: 3,
  },
  {
    id: '6', mnai_deal_id: 'MNAI-2026-0089', company_number: '14321567',
    company_name: 'Elvie', deal_date: '2026-01-30',
    amount_gbp: 6_000_000_00, stage: 'series_c', investors: ['BGF', 'Octopus Ventures'],
    is_all_female_founded: true, founder_count: 1, female_founder_count: 1,
  },
  {
    id: '7', mnai_deal_id: 'MNAI-2026-0095', company_number: '14890123',
    company_name: 'Jude', deal_date: '2026-02-03',
    amount_gbp: 1_200_000_00, stage: 'series_a', investors: ['Seedcamp', 'True Capital'],
    is_all_female_founded: true, founder_count: 2, female_founder_count: 2,
  },

  // === NON-FEMALE-FOUNDED DEALS (the other ~98%) ===
  // Spread across the date range so every few days has a deal
  {
    id: '100', mnai_deal_id: 'MNAI-2026-0002', company_number: '14111111',
    company_name: 'Revolut', deal_date: '2026-01-03',
    amount_gbp: 80_000_000_00, stage: 'series_e_plus', investors: ['SoftBank', 'Tiger Global'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '101', mnai_deal_id: 'MNAI-2026-0003', company_number: '14222222',
    company_name: 'Monzo', deal_date: '2026-01-05',
    amount_gbp: 35_000_000_00, stage: 'series_e_plus', investors: ['Accel', 'GV'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 0,
  },
  {
    id: '102', mnai_deal_id: 'MNAI-2026-0005', company_number: '14333333',
    company_name: 'Graphcore', deal_date: '2026-01-07',
    amount_gbp: 25_000_000_00, stage: 'series_d', investors: ['Atomico', 'Sequoia'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '103', mnai_deal_id: 'MNAI-2026-0007', company_number: '14444444',
    company_name: 'Checkout.com', deal_date: '2026-01-09',
    amount_gbp: 50_000_000_00, stage: 'series_e_plus', investors: ['Insight Partners', 'DST Global'],
    is_all_female_founded: false, founder_count: 1, female_founder_count: 0,
  },
  {
    id: '104', mnai_deal_id: 'MNAI-2026-0010', company_number: '14555555',
    company_name: 'DeepMind Spinoff Alpha', deal_date: '2026-01-11',
    amount_gbp: 40_000_000_00, stage: 'series_b', investors: ['Balderton Capital'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 1,
  },
  {
    id: '105', mnai_deal_id: 'MNAI-2026-0012', company_number: '14666666',
    company_name: 'Tractable', deal_date: '2026-01-13',
    amount_gbp: 18_000_000_00, stage: 'series_c', investors: ['Insight Partners'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '106', mnai_deal_id: 'MNAI-2026-0016', company_number: '14777777',
    company_name: 'Cleo AI', deal_date: '2026-01-15',
    amount_gbp: 15_000_000_00, stage: 'series_b', investors: ['EQT Ventures'],
    is_all_female_founded: false, founder_count: 1, female_founder_count: 0,
  },
  {
    id: '107', mnai_deal_id: 'MNAI-2026-0019', company_number: '14888888',
    company_name: 'Wayve', deal_date: '2026-01-17',
    amount_gbp: 60_000_000_00, stage: 'series_c', investors: ['SoftBank', 'Microsoft'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '108', mnai_deal_id: 'MNAI-2026-0022', company_number: '14999999',
    company_name: 'Synthesised', deal_date: '2026-01-19',
    amount_gbp: 8_000_000_00, stage: 'series_a', investors: ['Lakestar'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '109', mnai_deal_id: 'MNAI-2026-0025', company_number: '15100000',
    company_name: 'Paddle', deal_date: '2026-01-21',
    amount_gbp: 20_000_000_00, stage: 'series_c', investors: ['KKR', 'FTV Capital'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '110', mnai_deal_id: 'MNAI-2026-0028', company_number: '15200000',
    company_name: 'Snyk', deal_date: '2026-01-23',
    amount_gbp: 30_000_000_00, stage: 'series_d', investors: ['Accel', 'GV'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 0,
  },
  {
    id: '111', mnai_deal_id: 'MNAI-2026-0033', company_number: '15300000',
    company_name: 'Faculty AI', deal_date: '2026-01-25',
    amount_gbp: 12_000_000_00, stage: 'series_b', investors: ['Apax Digital'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 0,
  },
  {
    id: '112', mnai_deal_id: 'MNAI-2026-0036', company_number: '15400000',
    company_name: 'Improbable', deal_date: '2026-01-27',
    amount_gbp: 45_000_000_00, stage: 'series_c', investors: ['SoftBank', 'a16z'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '113', mnai_deal_id: 'MNAI-2026-0040', company_number: '15500000',
    company_name: 'Zilch', deal_date: '2026-01-29',
    amount_gbp: 22_000_000_00, stage: 'series_c', investors: ['DMG Ventures'],
    is_all_female_founded: false, founder_count: 1, female_founder_count: 0,
  },
  {
    id: '114', mnai_deal_id: 'MNAI-2026-0042', company_number: '15600000',
    company_name: 'Oxwash', deal_date: '2026-01-08',
    amount_gbp: 3_000_000_00, stage: 'seed', investors: ['Hoxton Ventures'],
    is_all_female_founded: false, founder_count: 1, female_founder_count: 0,
  },
  {
    id: '115', mnai_deal_id: 'MNAI-2026-0044', company_number: '15700000',
    company_name: 'Lendable', deal_date: '2026-01-12',
    amount_gbp: 10_000_000_00, stage: 'series_a', investors: ['Balderton Capital'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '116', mnai_deal_id: 'MNAI-2026-0046', company_number: '15800000',
    company_name: 'Ripjar', deal_date: '2026-01-16',
    amount_gbp: 7_000_000_00, stage: 'series_a', investors: ['Winton Ventures'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 1,
  },
  {
    id: '117', mnai_deal_id: 'MNAI-2026-0050', company_number: '15900000',
    company_name: 'Signal AI', deal_date: '2026-01-20',
    amount_gbp: 5_500_000_00, stage: 'series_a', investors: ['MMC Ventures'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '118', mnai_deal_id: 'MNAI-2026-0053', company_number: '16000000',
    company_name: 'Nested', deal_date: '2026-01-31',
    amount_gbp: 2_500_000_00, stage: 'seed', investors: ['Northzone'],
    is_all_female_founded: false, founder_count: 2, female_founder_count: 0,
  },
  {
    id: '119', mnai_deal_id: 'MNAI-2026-0055', company_number: '16100000',
    company_name: 'Starling Bank', deal_date: '2026-02-01',
    amount_gbp: 55_000_000_00, stage: 'series_e_plus', investors: ['Fidelity', 'Goldman Sachs'],
    is_all_female_founded: false, founder_count: 1, female_founder_count: 0,
  },
  {
    id: '120', mnai_deal_id: 'MNAI-2026-0058', company_number: '16200000',
    company_name: 'GoCardless', deal_date: '2026-02-04',
    amount_gbp: 28_000_000_00, stage: 'series_d', investors: ['Adams Street Partners'],
    is_all_female_founded: false, founder_count: 3, female_founder_count: 0,
  },
];

// Generate daily snapshots from Jan 1 to Feb 6, 2026
function generateDailySnapshots(): DailySnapshot[] {
  const snapshots: DailySnapshot[] = [];
  const start = new Date('2026-01-01');
  const end = new Date('2026-02-06');

  let cumulativeTotal = 0;
  let cumulativeFemale = 0;
  let cumulativeTotalCount = 0;
  let cumulativeFemaleCount = 0;

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];

    const dealsToday = MOCK_DEALS.filter((deal) => deal.deal_date === dateStr);
    const dailyTotal = dealsToday.reduce((sum, deal) => sum + deal.amount_gbp, 0);
    const dailyFemale = dealsToday
      .filter((deal) => deal.is_all_female_founded)
      .reduce((sum, deal) => sum + deal.amount_gbp, 0);
    const dailyTotalCount = dealsToday.length;
    const dailyFemaleCount = dealsToday.filter((deal) => deal.is_all_female_founded).length;

    cumulativeTotal += dailyTotal;
    cumulativeFemale += dailyFemale;
    cumulativeTotalCount += dailyTotalCount;
    cumulativeFemaleCount += dailyFemaleCount;

    const percentage =
      cumulativeTotal > 0
        ? Math.round((cumulativeFemale / cumulativeTotal) * 10000) / 100
        : 0;

    snapshots.push({
      id: `snap-${dateStr}`,
      snapshot_date: dateStr,
      total_vc_amount_gbp: cumulativeTotal,
      female_vc_amount_gbp: cumulativeFemale,
      total_deal_count: cumulativeTotalCount,
      female_deal_count: cumulativeFemaleCount,
      female_percentage: percentage,
      daily_total_amount_gbp: dailyTotal,
      daily_female_amount_gbp: dailyFemale,
      daily_total_count: dailyTotalCount,
      daily_female_count: dailyFemaleCount,
      computed_at: new Date().toISOString(),
    });
  }

  return snapshots;
}

const MOCK_SNAPSHOTS = generateDailySnapshots();

// --- Data access functions (swappable to Supabase later) ---

export function getLatestSnapshot(): DailySnapshot {
  return MOCK_SNAPSHOTS[MOCK_SNAPSHOTS.length - 1];
}

export function getHistoricalSnapshots(): DailySnapshot[] {
  return MOCK_SNAPSHOTS;
}

export function getRecentFemaleDeals(limit = 10): VcDeal[] {
  return MOCK_DEALS
    .filter((d) => d.is_all_female_founded)
    .sort((a, b) => b.deal_date.localeCompare(a.deal_date))
    .slice(0, limit);
}

export function getAllDeals(): VcDeal[] {
  return MOCK_DEALS;
}

export function getStageBreakdown(): StageBreakdown[] {
  const stageLabels: Record<DealStage, string> = {
    seed: 'Seed',
    series_a: 'Series A',
    series_b: 'Series B',
    series_c: 'Series C',
    series_d: 'Series D',
    series_e_plus: 'Series E+',
    other: 'Other',
  };

  const stages: DealStage[] = ['seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e_plus'];

  return stages.map((stage) => {
    const stageDeals = MOCK_DEALS.filter((d) => d.stage === stage);
    const femaleDeals = stageDeals.filter((d) => d.is_all_female_founded);
    return {
      stage,
      label: stageLabels[stage],
      total_amount: stageDeals.reduce((sum, d) => sum + d.amount_gbp, 0),
      female_amount: femaleDeals.reduce((sum, d) => sum + d.amount_gbp, 0),
      total_count: stageDeals.length,
      female_count: femaleDeals.length,
    };
  });
}
