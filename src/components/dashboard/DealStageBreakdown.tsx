'use client';

import { formatGBP } from '@/lib/utils/format';
import type { StageBreakdown } from '@/types/dashboard';

interface DealStageBreakdownProps {
  data: StageBreakdown[];
}

export function DealStageBreakdown({ data }: DealStageBreakdownProps) {
  const maxAmount = Math.max(...data.map((d) => d.total_amount));

  return (
    <div className="border-4 border-[#003d50] bg-white p-6">
      <h3 className="text-[#003d50] text-xs font-bold uppercase tracking-[0.15em] mb-6">
        Investment by Stage
      </h3>
      <div className="space-y-4">
        {data.map((stage) => {
          const totalWidth = maxAmount > 0 ? (stage.total_amount / maxAmount) * 100 : 0;
          const femaleWidth =
            stage.total_amount > 0
              ? (stage.female_amount / stage.total_amount) * totalWidth
              : 0;

          return (
            <div key={stage.stage}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#003d50] text-sm font-bold">
                  {stage.label}
                </span>
                <span className="text-[#595959] text-xs">
                  {formatGBP(stage.total_amount)}
                  {stage.female_amount > 0 && (
                    <span className="text-[#856c2e] ml-2">
                      ({formatGBP(stage.female_amount)} female-founded)
                    </span>
                  )}
                </span>
              </div>
              <div className="relative h-6 bg-[#e5ded0]">
                {/* Total bar */}
                <div
                  className="absolute inset-y-0 left-0 bg-[#003d50]/20"
                  style={{ width: `${totalWidth}%` }}
                />
                {/* Female portion */}
                {femaleWidth > 0 && (
                  <div
                    className="absolute inset-y-0 left-0 bg-[#856c2e]"
                    style={{ width: `${femaleWidth}%` }}
                  />
                )}
              </div>
              <div className="flex justify-between mt-1 text-[10px] text-[#595959]">
                <span>{stage.total_count} deals total</span>
                {stage.female_count > 0 && (
                  <span className="text-[#856c2e]">
                    {stage.female_count} female-founded
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
