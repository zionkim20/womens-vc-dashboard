import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TowerVisualization } from '@/components/dashboard/TowerVisualization';
import { PercentageTracker } from '@/components/dashboard/PercentageTracker';
import { StatsBar } from '@/components/dashboard/StatsBar';
import { TimelineChart } from '@/components/dashboard/TimelineChart';
import { DealStageBreakdown } from '@/components/dashboard/DealStageBreakdown';
import { RecentDeals } from '@/components/dashboard/RecentDeals';
import { LastUpdated } from '@/components/dashboard/LastUpdated';
import {
  getLatestSnapshot,
  getHistoricalSnapshots,
  getRecentFemaleDeals,
  getStageBreakdown,
} from '@/lib/mock-data';

export default function DashboardPage() {
  const latest = getLatestSnapshot();
  const history = getHistoricalSnapshots();
  const recentFemaleDeals = getRecentFemaleDeals();
  const stageBreakdown = getStageBreakdown();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-[#003d50] py-12 px-6 text-center">
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
          The Funding Gap
        </h1>
        <p className="text-white/60 text-base sm:text-lg mt-3 max-w-2xl mx-auto">
          Only <span className="text-[#856c2e] font-bold">2p of every £1</span> invested
          by UK venture capital goes to all-female-founded teams.
          We&apos;re tracking the path to <span className="text-[#127059] font-bold">3%</span>.
        </p>
      </section>

      {/* Tower Visualization */}
      <TowerVisualization
        totalAmount={latest.total_vc_amount_gbp}
        femaleAmount={latest.female_vc_amount_gbp}
        percentage={latest.female_percentage}
      />

      {/* Stats Bar */}
      <section className="max-w-[1260px] mx-auto w-full px-6 mt-10">
        <StatsBar snapshot={latest} />
      </section>

      {/* Percentage Tracker */}
      <section className="max-w-[1260px] mx-auto w-full px-6 mt-8">
        <PercentageTracker current={latest.female_percentage} />
      </section>

      {/* Charts Row */}
      <section className="max-w-[1260px] mx-auto w-full px-6 mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TimelineChart data={history} />
        <DealStageBreakdown data={stageBreakdown} />
      </section>

      {/* Recent Deals */}
      <section className="max-w-[1260px] mx-auto w-full px-6 mt-8">
        <RecentDeals deals={recentFemaleDeals} />
      </section>

      {/* Last Updated */}
      <section className="max-w-[1260px] mx-auto w-full px-6">
        <LastUpdated date={latest.computed_at} />
      </section>

      <div className="flex-1" />
      <Footer />
    </div>
  );
}
