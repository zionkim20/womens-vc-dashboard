export interface VcDeal {
  id: string;
  mnai_deal_id: string;
  company_number: string;
  company_name: string;
  deal_date: string;
  amount_gbp: number; // in pence
  stage: DealStage;
  investors: string[];
  is_all_female_founded: boolean;
  founder_count: number;
  female_founder_count: number;
}

export type DealStage =
  | 'seed'
  | 'series_a'
  | 'series_b'
  | 'series_c'
  | 'series_d'
  | 'series_e_plus'
  | 'other';

export interface DailySnapshot {
  id: string;
  snapshot_date: string;
  total_vc_amount_gbp: number; // in pence
  female_vc_amount_gbp: number; // in pence
  total_deal_count: number;
  female_deal_count: number;
  female_percentage: number;
  daily_total_amount_gbp: number;
  daily_female_amount_gbp: number;
  daily_total_count: number;
  daily_female_count: number;
  computed_at: string;
}

export interface StageBreakdown {
  stage: DealStage;
  label: string;
  total_amount: number;
  female_amount: number;
  total_count: number;
  female_count: number;
}
