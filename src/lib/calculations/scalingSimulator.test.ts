import { describe, expect, it } from "vitest";
import type { WorkloadConfiguration } from "@/types";
import { simulateScaling } from "./scalingSimulator";

const workload: WorkloadConfiguration = {
  name: "Scale test",
  users: 800,
  workloadType: "Web application",
  storageGb: 100,
  dataTransferGb: 100,
  requiresOsControl: false,
  dataMustStayOnCampus: false,
  trafficCurve: [
    0, 0, 0, 0, 0, 0, 0, 0, 0,
    400, 400, 400, 400, 400, 400, 400, 400, 400, 400, 400,
    0, 0, 0, 0,
  ],
};

describe("elasticity simulator", () => {
  it("uses a one-hour scale-up delay", () => {
    const result = simulateScaling(workload);
    expect(result.data[9].desiredInstances).toBe(2);
    expect(result.data[9].availableInstances).toBe(1);
    expect(result.data[9].slaBreach).toBe(true);
    expect(result.data[10].availableInstances).toBe(2);
  });

  it("identifies every breach hour", () => {
    const result = simulateScaling(workload);
    expect(result.slaBreachHours).toEqual([9]);
  });

  it("never provisions fewer than one instance", () => {
    const zeroTraffic = { ...workload, trafficCurve: Array(24).fill(0) };
    const result = simulateScaling(zeroTraffic);
    expect(result.peakInstances).toBe(1);
    expect(result.data.every((hour) => hour.availableInstances >= 1)).toBe(true);
  });
});
