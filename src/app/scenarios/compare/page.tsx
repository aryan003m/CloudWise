"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import { formatRupees } from "@/lib/utils";
import type { CostComparison, ScalingSimulation, WorkloadConfiguration } from "@/types";

type Scenario = {
  id: string;
  name: string;
  workload: WorkloadConfiguration;
  recommendation: { serviceModel: string; deploymentModel: string };
  costs: CostComparison;
  scaling: ScalingSimulation;
};

function CompareScenariosContent() {
  const searchParams = useSearchParams();
  const [scenarios, setScenarios] = useState<[Scenario | null, Scenario | null]>([null, null]);
  const [error, setError] = useState("");
  const leftId = searchParams.get("left");
  const rightId = searchParams.get("right");

  useEffect(() => {
    const left = searchParams.get("left");
    const right = searchParams.get("right");
    if (!left || !right) return;

    void Promise.all([fetch(`/api/scenarios/${left}`), fetch(`/api/scenarios/${right}`)])
      .then(async ([leftResponse, rightResponse]) => {
        const leftBody = await leftResponse.json();
        const rightBody = await rightResponse.json();
        if (!leftResponse.ok || !rightResponse.ok) throw new Error("Unable to retrieve both scenarios.");
        setScenarios([leftBody.scenario, rightBody.scenario]);
      })
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to compare scenarios."));
  }, [searchParams]);

  if (!leftId || !rightId) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <p className="border-l-4 border-red-700 bg-red-50 p-5 text-sm text-red-800">Select two saved scenarios to compare.</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <p className="border-l-4 border-red-700 bg-red-50 p-5 text-sm text-red-800">{error}</p>
        </main>
      </div>
    );
  }

  const [left, right] = scenarios;
  if (!left || !right) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <p className="border border-[#dddddd] p-6 text-sm text-[#737373]">Loading comparison...</p>
        </main>
      </div>
    );
  }

  const leftPeak = Math.max(...left.workload.trafficCurve);
  const rightPeak = Math.max(...right.workload.trafficCurve);
  const leftMonthly = left.costs[left.costs.cheapestOption].total;
  const rightMonthly = right.costs[right.costs.cheapestOption].total;

  const rows = [
    ["Workload type", left.workload.workloadType, right.workload.workloadType],
    ["Users", left.workload.users.toLocaleString("en-IN"), right.workload.users.toLocaleString("en-IN")],
    ["Storage", `${left.workload.storageGb.toLocaleString("en-IN")} GB`, `${right.workload.storageGb.toLocaleString("en-IN")} GB`],
    ["Peak traffic", `${leftPeak} req/s`, `${rightPeak} req/s`],
    ["Service model", left.recommendation.serviceModel, right.recommendation.serviceModel],
    ["Deployment model", left.recommendation.deploymentModel, right.recommendation.deploymentModel],
    ["Monthly cost", formatRupees(leftMonthly), formatRupees(rightMonthly)],
    ["Required instances", left.costs.requiredInstances.toString(), right.costs.requiredInstances.toString()],
    ["Elasticity savings", formatRupees(left.scaling.moneySaved), formatRupees(right.scaling.moneySaved)],
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Saved scenario comparison</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Side-by-side comparison</h1>
        </section>

        <div className="overflow-x-auto border border-[#dddddd]">
          <table className="w-full min-w-[700px] border-collapse">
            <thead className="bg-[#111111] text-white">
              <tr>
                <th className="px-5 py-4 text-left font-mono text-[10px] uppercase tracking-[0.14em]">Metric</th>
                <th className="px-5 py-4 text-left text-sm">{left.name}</th>
                <th className="px-5 py-4 text-left text-sm">{right.name}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([metric, leftValue, rightValue]) => (
                <tr key={metric}>
                  <td className="border-t border-[#dddddd] px-5 py-4 font-mono text-[10px] font-bold uppercase text-[#737373]">{metric}</td>
                  <td className="border-t border-[#dddddd] px-5 py-4 text-sm font-semibold">{leftValue}</td>
                  <td className="border-t border-[#dddddd] px-5 py-4 text-sm font-semibold">{rightValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default function CompareScenariosPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen">
          <Header />
          <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
            <p className="border border-[#dddddd] p-6 text-sm text-[#737373]">Loading comparison...</p>
          </main>
        </div>
      }
    >
      <CompareScenariosContent />
    </Suspense>
  );
}
