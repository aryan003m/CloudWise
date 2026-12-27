import type { ScalingSimulation, WorkloadConfiguration } from "@/types";
import { chooseIaasConfiguration } from "./costCalculator";

export const TARGET_UTILIZATION = 0.70;
export const MINIMUM_INSTANCES = 1;
export const SCALE_UP_DELAY_HOURS = 1;

export function simulateScaling(workload: WorkloadConfiguration): ScalingSimulation {
  const peakTraffic = workload.trafficCurve.length ? Math.max(...workload.trafficCurve) : 0;
  const iaas = chooseIaasConfiguration(peakTraffic);
  const effectiveCapacity = iaas.capacity * TARGET_UTILIZATION;
  const desiredInstances = workload.trafficCurve.map((traffic) =>
    Math.max(MINIMUM_INSTANCES, Math.ceil(traffic / effectiveCapacity))
  );

  const availableInstances = desiredInstances.map((_, hour) => {
    if (hour === 0) return MINIMUM_INSTANCES;
    return Math.max(MINIMUM_INSTANCES, desiredInstances[hour - 1]);
  });

  const peakInstances = Math.max(MINIMUM_INSTANCES, ...desiredInstances);
  const slaBreachHours: number[] = [];
  const data = desiredInstances.map((desired, hour) => {
    const available = availableInstances[hour];
    const slaBreach = available < desired;
    if (slaBreach) slaBreachHours.push(hour);
    return {
      hour,
      traffic: workload.trafficCurve[hour] ?? 0,
      desiredInstances: desired,
      availableInstances: available,
      fixedInstances: peakInstances,
      slaBreach,
    };
  });

  const elasticInstanceHours = availableInstances.reduce((sum, instances) => sum + instances, 0);
  const fixedInstanceHours = peakInstances * 24;
  const elasticScalingCost = elasticInstanceHours * iaas.hourlyRate;
  const fixedProvisioningCost = fixedInstanceHours * iaas.hourlyRate;
  const overProvisioningWastePercent =
    fixedInstanceHours === 0
      ? 0
      : Math.max(0, ((fixedInstanceHours - elasticInstanceHours) / fixedInstanceHours) * 100);

  return {
    trafficCurve: workload.trafficCurve,
    targetUtilization: TARGET_UTILIZATION,
    minimumInstances: MINIMUM_INSTANCES,
    scaleUpDelayHours: SCALE_UP_DELAY_HOURS,
    instanceCapacity: iaas.capacity,
    hourlyRate: iaas.hourlyRate,
    instanceSize: iaas.size,
    data,
    totalInstancesUsed: elasticInstanceHours,
    peakInstances,
    slaBreachHours,
    overProvisioningWastePercent,
    elasticScalingCost,
    fixedProvisioningCost,
    moneySaved: fixedProvisioningCost - elasticScalingCost,
  };
}
