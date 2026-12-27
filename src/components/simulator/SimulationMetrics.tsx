import type { ScalingSimulation } from "@/types";
import { formatRupees } from "@/lib/utils";

export default function SimulationMetrics({ simulation }: { simulation: ScalingSimulation }) {
  const metrics = [
    ["Total instance-hours", simulation.totalInstancesUsed.toLocaleString("en-IN")],
    ["Peak instances", simulation.peakInstances.toString()],
    ["SLA breach hours", simulation.slaBreachHours.length ? simulation.slaBreachHours.join(", ") : "None"],
    ["Over-provisioning waste", `${simulation.overProvisioningWastePercent.toFixed(1)}%`],
    ["Elastic scaling cost", formatRupees(simulation.elasticScalingCost)],
    ["Fixed provisioning cost", formatRupees(simulation.fixedProvisioningCost)],
    ["Money saved", formatRupees(simulation.moneySaved)],
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(([label, value], index) => (
        <article key={label} className={index === 6 ? "border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-5" : "border border-[#dddddd] p-5"}>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#737373]">{label}</p>
          <p className="mt-3 break-words text-xl font-bold">{value}</p>
        </article>
      ))}
    </div>
  );
}
