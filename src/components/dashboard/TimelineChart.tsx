'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { ClientOnly } from '@/components/ui/ClientOnly';
import { BASELINE_PERCENTAGE, GOAL_PERCENTAGE } from '@/lib/utils/constants';
import type { DailySnapshot } from '@/types/dashboard';

interface TimelineChartProps {
  data: DailySnapshot[];
}

export function TimelineChart({ data }: TimelineChartProps) {
  // Only show days that have data, sample to weekly to avoid overcrowding
  const filtered = data.filter((d) => d.total_vc_amount_gbp > 0);

  // Show every 3rd day to keep chart readable, plus always include last point
  const chartData = filtered
    .filter((_, i) => i % 3 === 0 || i === filtered.length - 1)
    .map((d) => ({
      date: d.snapshot_date,
      label: new Date(d.snapshot_date + 'T12:00:00').toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
      }),
      percentage: d.female_percentage,
    }));

  return (
    <div className="border-4 border-[#003d50] bg-white p-6">
      <h3 className="text-[#003d50] text-xs font-bold uppercase tracking-[0.15em] mb-6">
        Female-Founded Share Over Time
      </h3>

      <ClientOnly
        className="h-[300px] bg-[#e5ded0]/20"
        fallback={<div className="h-[300px] bg-[#e5ded0]/20 animate-pulse" />}
      >
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5ded0" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: '#595959' }}
                tickLine={false}
                axisLine={{ stroke: '#003d50' }}
                interval={0}
              />
              <YAxis
                domain={[0, 4]}
                ticks={[0, 1, 2, 3, 4]}
                tick={{ fontSize: 10, fill: '#595959' }}
                tickLine={false}
                axisLine={{ stroke: '#003d50' }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#003d50',
                  border: 'none',
                  borderRadius: 0,
                  fontSize: 12,
                  color: '#fff',
                }}
                formatter={(value) => [
                  `${Number(value).toFixed(2)}%`,
                  'Female-Founded Share',
                ]}
                labelStyle={{ color: '#856c2e', fontWeight: 'bold' }}
              />
              <ReferenceLine
                y={BASELINE_PERCENTAGE}
                stroke="#595959"
                strokeDasharray="4 4"
                label={{
                  value: `${BASELINE_PERCENTAGE}% baseline`,
                  position: 'right',
                  fontSize: 10,
                  fill: '#595959',
                }}
              />
              <ReferenceLine
                y={GOAL_PERCENTAGE}
                stroke="#127059"
                strokeDasharray="4 4"
                label={{
                  value: `${GOAL_PERCENTAGE}% goal`,
                  position: 'right',
                  fontSize: 10,
                  fill: '#127059',
                }}
              />
              <Area
                type="monotone"
                dataKey="percentage"
                stroke="#856c2e"
                strokeWidth={3}
                fill="#856c2e"
                fillOpacity={0.25}
                dot={{ r: 4, fill: '#856c2e', stroke: '#fff', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#856c2e', stroke: '#fff', strokeWidth: 2 }}
                connectNulls
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ClientOnly>
    </div>
  );
}
