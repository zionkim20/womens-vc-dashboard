'use client';

import { motion } from 'framer-motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { ClientOnly } from '@/components/ui/ClientOnly';
import { BASELINE_PERCENTAGE, GOAL_PERCENTAGE } from '@/lib/utils/constants';

interface PercentageTrackerProps {
  current: number;
}

function PercentageTrackerContent({ current }: PercentageTrackerProps) {
  const baseline = BASELINE_PERCENTAGE;
  const goal = GOAL_PERCENTAGE;

  // Map current value to position on the bar
  // Bar range: 0% to goal + 1% (so 0 to 4)
  const barMax = goal + 1;
  const currentPercent = (current / barMax) * 100;
  const baselinePercent = (baseline / barMax) * 100;
  const goalPercent = (goal / barMax) * 100;

  const changeFromBaseline = current - baseline;
  const isPositive = changeFromBaseline >= 0;

  return (
    <div className="bg-white border-4 border-[#003d50] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-[#003d50] text-xs font-bold uppercase tracking-[0.15em]">
            Progress Toward Goal
          </h3>
          <p className="text-[#595959] text-sm mt-1">
            Tracking from {baseline}% baseline to {goal}% target
          </p>
        </div>
        <div className="text-right">
          <span className="text-[#003d50] text-4xl sm:text-5xl font-black">
            <AnimatedNumber
              value={Math.round(current * 10)}
              format={(v) => `${(v / 10).toFixed(1)}%`}
              duration={2500}
            />
          </span>
          <p
            className={`text-sm font-bold mt-1 ${
              isPositive ? 'text-[#127059]' : 'text-red-600'
            }`}
          >
            {isPositive ? '+' : ''}
            {changeFromBaseline.toFixed(1)}% since baseline
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-10 bg-[#e5ded0] border-4 border-[#003d50]">
        {/* Filled portion */}
        <motion.div
          className="absolute inset-y-0 left-0 bg-[#856c2e]"
          initial={{ width: 0 }}
          animate={{ width: `${currentPercent}%` }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
        />

        {/* Baseline marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#003d50] z-10"
          style={{ left: `${baselinePercent}%` }}
        />
        <div
          className="absolute -bottom-7 text-[10px] font-bold text-[#003d50] -translate-x-1/2"
          style={{ left: `${baselinePercent}%` }}
        >
          {baseline}% baseline
        </div>

        {/* Goal marker */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-[#127059] z-10"
          style={{ left: `${goalPercent}%` }}
        />
        <div
          className="absolute -bottom-7 text-[10px] font-bold text-[#127059] -translate-x-1/2"
          style={{ left: `${goalPercent}%` }}
        >
          {goal}% goal
        </div>

        {/* Current value indicator */}
        <motion.div
          className="absolute -top-3 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#856c2e] z-20 -translate-x-1/2"
          initial={{ left: 0 }}
          animate={{ left: `${currentPercent}%` }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
        />
      </div>

      {/* Scale labels */}
      <div className="flex justify-between mt-10 text-[10px] text-[#595959]">
        <span>0%</span>
        <span>1%</span>
        <span>2%</span>
        <span>3%</span>
        <span>4%</span>
      </div>
    </div>
  );
}

export function PercentageTracker(props: PercentageTrackerProps) {
  return (
    <ClientOnly
      className="min-h-[180px] border-4 border-[#003d50] bg-white"
      fallback={<div className="min-h-[180px] border-4 border-[#003d50] bg-white animate-pulse" />}
    >
      <PercentageTrackerContent {...props} />
    </ClientOnly>
  );
}
