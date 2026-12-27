import { describe, expect, it } from "vitest";
import type { WorkloadConfiguration } from "@/types";
import { calculateCosts } from "./costCalculator";

const workload: WorkloadConfiguration = {
  name: "Test",
  users: 800,
  workloadType: "College ERP",
  storageGb: 500,
  dataTransferGb: 1000,
  requiresOsControl: false,
  dataMustStayOnCampus: false,
  trafficCurve: Array(24).fill(100),
};

describe("cost calculator", () => {
  it("includes all required cost components", () => {
    const costs = calculateCosts(workload);
    expect(costs.onDemandIaas.compute).toBe(2880);
    expect(costs.onDemandIaas.storage).toBe(1000);
    expect(costs.onDemandIaas.dataTransfer).toBe(5000);
    expect(costs.onDemandIaas.total).toBe(8880);
  });

  it("applies the exact reserved 40 percent discount", () => {
    const costs = calculateCosts(workload);
    expect(costs.reservedIaas.compute).toBe(1728);
  });

  it("calculates SaaS and on-premise rates", () => {
    const costs = calculateCosts(workload);
    expect(costs.saas.compute).toBe(120000);
    expect(costs.onPremise.compute).toBe(9666.666666666668);
  });
});
