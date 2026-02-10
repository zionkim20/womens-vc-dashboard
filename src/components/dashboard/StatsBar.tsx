'use client';

import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { formatGBP, formatNumber } from '@/lib/utils/format';
import type { DailySnapshot } from '@/types/dashboard';

interface StatsBarProps {
  snapshot: DailySnapshot;
}

export function StatsBar({ snapshot }: StatsBarProps) {
  const stats = [
    {
      label: 'Total VC Invested',
      value: snapshot.total_vc_amount_gbp,
      format: formatGBP,
      color: 'text-[#003d50]',
    },
    {
      label: 'Female-Founded VC',
      value: snapshot.female_vc_amount_gbp,
      format: formatGBP,
      color: 'text-[#856c2e]',
    },
    {
      label: 'Total Deals',
      value: snapshot.total_deal_count,
      format: formatNumber,
      color: 'text-[#003d50]',
    },
    {
      label: 'Female-Founded Deals',
      value: snapshot.female_deal_count,
      format: formatNumber,
      color: 'text-[#856c2e]',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="border-4 border-[#003d50] p-5 -ml-[4px] first:ml-0 -mt-[4px] first:mt-0 lg:first:mt-0 lg:[&:nth-child(-n+4)]:mt-0"
        >
          <p className="text-[#595959] text-[10px] font-bold uppercase tracking-[0.15em] mb-2">
            {stat.label}
          </p>
          <AnimatedNumber
            value={stat.value}
            format={stat.format}
            className={`${stat.color} text-2xl font-black`}
          />
        </div>
      ))}
    </div>
  );
}
