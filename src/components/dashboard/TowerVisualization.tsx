'use client';

import { motion } from 'framer-motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { ClientOnly } from '@/components/ui/ClientOnly';
import { formatGBP } from '@/lib/utils/format';

interface TowerVisualizationProps {
  totalAmount: number; // in pence
  femaleAmount: number; // in pence
  percentage: number;
}

function TowerContent({ totalAmount, femaleAmount, percentage }: TowerVisualizationProps) {
  // Female bar height as a percentage of the total bar
  // Use minimum 3% so it's always visible
  const femaleHeightPercent = Math.max((femaleAmount / totalAmount) * 100, 3);
  const maxBarHeight = 300;

  return (
    <div className="flex items-end justify-center gap-8 sm:gap-16 md:gap-24 px-4"
         style={{ height: `${maxBarHeight + 100}px` }}>
      {/* Total VC Tower */}
      <div className="flex flex-col items-center" style={{ height: '100%', justifyContent: 'flex-end' }}>
        <div className="mb-3 text-center">
          <AnimatedNumber
            value={totalAmount}
            format={formatGBP}
            className="text-white text-2xl sm:text-3xl font-black"
          />
        </div>
        <motion.div
          className="bg-white/10 border-4 border-white/20"
          style={{ width: 140 }}
          initial={{ height: 0 }}
          animate={{ height: maxBarHeight }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className="mt-4 text-center">
          <p className="text-white font-bold text-sm uppercase tracking-wider">
            Total UK VC
          </p>
          <p className="text-white/50 text-xs mt-1">All investment</p>
        </div>
      </div>

      {/* Divider with percentage */}
      <div className="flex flex-col items-center justify-end" style={{ height: '100%', paddingBottom: 48 }}>
        <div className="bg-[#856c2e] border-4 border-[#856c2e] px-4 py-3 text-center">
          <AnimatedNumber
            value={Math.round(percentage * 10)}
            format={(v) => `${(v / 10).toFixed(1)}%`}
            className="text-white text-3xl sm:text-4xl font-black"
            duration={2500}
          />
        </div>
        <div className="w-px h-8 bg-[#856c2e]" />
        <p className="text-[#856c2e] text-xs font-bold uppercase tracking-wider mt-1">
          Share
        </p>
      </div>

      {/* Female-Founded Tower */}
      <div className="flex flex-col items-center" style={{ height: '100%', justifyContent: 'flex-end' }}>
        <div className="mb-3 text-center">
          <AnimatedNumber
            value={femaleAmount}
            format={formatGBP}
            className="text-[#856c2e] text-2xl sm:text-3xl font-black"
          />
        </div>
        <motion.div
          className="bg-[#856c2e] border-4 border-[#856c2e]"
          style={{ width: 140 }}
          initial={{ height: 0 }}
          animate={{ height: Math.round(maxBarHeight * (femaleHeightPercent / 100)) }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        />
        <div className="mt-4 text-center">
          <p className="text-[#856c2e] font-bold text-sm uppercase tracking-wider">
            All-Female Founded
          </p>
          <p className="text-white/50 text-xs mt-1">100% female teams</p>
        </div>
      </div>
    </div>
  );
}

export function TowerVisualization(props: TowerVisualizationProps) {
  return (
    <div className="bg-[#003d50] py-16 px-6">
      <div className="max-w-[1260px] mx-auto">
        <h2 className="text-white text-center text-sm font-bold uppercase tracking-[0.2em] mb-2">
          UK Venture Capital Investment 2026
        </h2>
        <p className="text-white/50 text-center text-sm mb-12">
          Every pound invested — and where it goes
        </p>

        <ClientOnly
          className="min-h-[420px]"
          fallback={<div className="min-h-[420px]" />}
        >
          <TowerContent {...props} />
        </ClientOnly>

        <p className="text-white/40 text-center text-xs mt-8 max-w-lg mx-auto">
          For every £1 invested by VCs in the UK, just {props.percentage.toFixed(0)}p goes to
          companies with all-female founding teams.
        </p>
      </div>
    </div>
  );
}
