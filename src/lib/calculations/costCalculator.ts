import type { CostComparison, WorkloadConfiguration } from "@/types";

export const ABES_MONTH_HOURS = 720;

export function chooseIaasConfiguration(peakRequestsPerSecond: number) {
  if (peakRequestsPerSecond <= 100) {
    return { size: "Small" as const, capacity: 100, hourlyRate: 4, instances: Math.max(1, Math.ceil(peakRequestsPerSecond / 100)) };
  }
  if (peakRequestsPerSecond <= 200) {
    return { size: "Medium" as const, capacity: 200, hourlyRate: 8, instances: Math.max(1, Math.ceil(peakRequestsPerSecond / 200)) };
  }
  return { size: "Large" as const, capacity: 400, hourlyRate: 16, instances: Math.max(1, Math.ceil(peakRequestsPerSecond / 400)) };
}

export function calculateCosts(workload: WorkloadConfiguration): CostComparison {
  const peak = workload.trafficCurve.length ? Math.max(...workload.trafficCurve) : 0;
  const iaas = chooseIaasConfiguration(peak);
  const storage = workload.storageGb * 2;
  const dataTransfer = workload.dataTransferGb * 5;

  const onDemandCompute = iaas.instances * iaas.hourlyRate * ABES_MONTH_HOURS;
  const reservedCompute = iaas.instances * iaas.hourlyRate * ABES_MONTH_HOURS * 0.6;
  const paasInstances = Math.max(1, Math.ceil(peak / 150));
  const paasCompute = paasInstances * 6 * ABES_MONTH_HOURS;
  const saasCompute = workload.users * 150;
  const onPremiseCompute = 240000 / 36 + 3000;

  const onDemandIaas = {
    compute: onDemandCompute,
    storage,
    dataTransfer,
    total: onDemandCompute + storage + dataTransfer,
    instances: iaas.instances,
    details: `${iaas.instances} × ${iaas.size} VM, ₹${iaas.hourlyRate}/hour`,
  };
  const reservedIaas = {
    compute: reservedCompute,
    storage,
    dataTransfer,
    total: reservedCompute + storage + dataTransfer,
    instances: iaas.instances,
    details: `${iaas.instances} × ${iaas.size} reserved VM, 40% discount`,
  };
  const paas = {
    compute: paasCompute,
    storage,
    dataTransfer,
    total: paasCompute + storage + dataTransfer,
    instances: paasInstances,
    details: `${paasInstances} PaaS instance${paasInstances === 1 ? "" : "s"}, 150 req/s each`,
  };
  const saas = {
    compute: saasCompute,
    storage,
    dataTransfer,
    total: saasCompute + storage + dataTransfer,
    details: `₹150 × ${workload.users} users`,
  };
  const onPremise = {
    compute: onPremiseCompute,
    storage,
    dataTransfer,
    total: onPremiseCompute + storage + dataTransfer,
    instances: 1,
    details: "One Large VM equivalent: ₹240,000 over 36 months plus ₹3,000 upkeep",
  };

  const options = { onDemandIaas, reservedIaas, paas, saas, onPremise };
  const cheapestOption = (Object.keys(options) as Array<keyof typeof options>).reduce((cheapest, key) =>
    options[key].total < options[cheapest].total ? key : cheapest
  );
  const highestCost = Math.max(...Object.values(options).map((option) => option.total));

  return {
    onDemandIaas,
    reservedIaas,
    paas,
    saas,
    onPremise,
    cheapestOption,
    requiredInstances: iaas.instances,
    instanceSize: iaas.size,
    potentialSavings: highestCost - options[cheapestOption].total,
  };
}
