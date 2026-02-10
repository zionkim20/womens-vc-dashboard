import { formatGBPFull } from '@/lib/utils/format';
import type { VcDeal, DealStage } from '@/types/dashboard';

interface RecentDealsProps {
  deals: VcDeal[];
}

const stageLabels: Record<DealStage, string> = {
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  series_d: 'Series D',
  series_e_plus: 'Series E+',
  other: 'Other',
};

export function RecentDeals({ deals }: RecentDealsProps) {
  return (
    <div className="border-4 border-[#003d50] bg-white">
      <div className="p-6 border-b-4 border-[#003d50]">
        <h3 className="text-[#003d50] text-xs font-bold uppercase tracking-[0.15em]">
          Recent All-Female-Founded Deals
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#e5ded0]">
              <th className="text-left p-3 text-[#003d50] text-xs font-bold uppercase tracking-wider">
                Company
              </th>
              <th className="text-left p-3 text-[#003d50] text-xs font-bold uppercase tracking-wider">
                Date
              </th>
              <th className="text-left p-3 text-[#003d50] text-xs font-bold uppercase tracking-wider">
                Stage
              </th>
              <th className="text-right p-3 text-[#003d50] text-xs font-bold uppercase tracking-wider">
                Amount
              </th>
              <th className="text-left p-3 text-[#003d50] text-xs font-bold uppercase tracking-wider hidden md:table-cell">
                Investors
              </th>
            </tr>
          </thead>
          <tbody>
            {deals.map((deal, i) => (
              <tr
                key={deal.id}
                className={i % 2 === 0 ? 'bg-white' : 'bg-[#e5ded0]/30'}
              >
                <td className="p-3 font-bold text-[#003d50]">
                  {deal.company_name}
                </td>
                <td className="p-3 text-[#595959]">
                  {new Date(deal.deal_date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td className="p-3">
                  <span className="bg-[#856c2e] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1">
                    {stageLabels[deal.stage]}
                  </span>
                </td>
                <td className="p-3 text-right font-bold text-[#856c2e]">
                  {formatGBPFull(deal.amount_gbp)}
                </td>
                <td className="p-3 text-[#595959] hidden md:table-cell">
                  {deal.investors.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {deals.length === 0 && (
        <div className="p-8 text-center text-[#595959] text-sm">
          No all-female-founded deals recorded yet.
        </div>
      )}
    </div>
  );
}
