import type { CostComparison } from "@/types";
import { formatRupees } from "@/lib/utils";

type Props = { costs: CostComparison };

const rows = [
  ["On-demand IaaS", "onDemandIaas"],
  ["Reserved IaaS", "reservedIaas"],
  ["PaaS", "paas"],
  ["SaaS", "saas"],
  ["On-premise", "onPremise"],
] as const;

export default function CostTable({ costs }: Props) {
  return (
    <div className="overflow-x-auto border border-[#dddddd]">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-[#111111] text-white">
          <tr>
            <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em]">Option</th>
            <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em]">Compute</th>
            <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em]">Storage</th>
            <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em]">Transfer</th>
            <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em]">Monthly total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, key]) => {
            const cost = costs[key];
            const cheapest = costs.cheapestOption === key;
            return (
              <tr key={key} className={cheapest ? "bg-[#f8f8f5]" : "bg-white"}>
                <td className="border-t border-[#dddddd] px-5 py-5">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold">{label}</span>
                    {cheapest && <span className="border border-[#d6c45a] px-2 py-1 font-mono text-[9px] font-bold uppercase">Cheapest</span>}
                  </div>
                  <p className="mt-1 max-w-xs text-xs text-[#737373]">{cost.details}</p>
                </td>
                <td className="border-t border-[#dddddd] px-5 py-5 text-sm">{formatRupees(cost.compute)}</td>
                <td className="border-t border-[#dddddd] px-5 py-5 text-sm">{formatRupees(cost.storage)}</td>
                <td className="border-t border-[#dddddd] px-5 py-5 text-sm">{formatRupees(cost.dataTransfer)}</td>
                <td className="border-t border-[#dddddd] px-5 py-5 text-lg font-bold">{formatRupees(cost.total)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
