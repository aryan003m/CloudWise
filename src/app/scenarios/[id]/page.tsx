"use client";

import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import CostTable from "@/components/comparison/CostTable";
import ScalingChart from "@/components/simulator/ScalingChart";
import SimulationMetrics from "@/components/simulator/SimulationMetrics";
import type { CostComparison, ScalingSimulation, WorkloadConfiguration } from "@/types";
import { formatRupees } from "@/lib/utils";

type Scenario = {
  id: string;
  name: string;
  workload: WorkloadConfiguration;
  recommendation: { serviceModel: string; deploymentModel: string; reasons: string[] };
  costs: CostComparison;
  scaling: ScalingSimulation;
  createdAt: string;
};

export default function ScenarioDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [error, setError] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    void params.then((resolved) => setId(resolved.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    void fetch(`/api/scenarios/${id}`, { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Unable to load scenario.");
        setScenario(body.scenario);
      })
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Unable to load scenario."));
  }, [id]);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        {error && <p className="border-l-4 border-red-700 bg-red-50 p-5 text-sm text-red-800">{error}</p>}
        {!scenario && !error && <p className="border border-[#dddddd] p-6 text-sm text-[#737373]">Loading scenario...</p>}
        {scenario && (
          <>
            <section className="mb-8 border-b border-[#dddddd] pb-7">
              <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Saved scenario</p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{scenario.name}</h1>
              <p className="mt-3 text-sm text-[#737373]">{scenario.workload.workloadType} · {scenario.workload.users.toLocaleString("en-IN")} users · Peak {Math.max(...scenario.workload.trafficCurve)} req/s</p>
            </section>

            <section className="grid gap-4 sm:grid-cols-3">
              <article className="border border-[#dddddd] p-5"><p className="font-mono text-[10px] font-bold uppercase text-[#737373]">Service model</p><p className="mt-3 text-2xl font-bold">{scenario.recommendation.serviceModel}</p></article>
              <article className="border border-[#dddddd] p-5"><p className="font-mono text-[10px] font-bold uppercase text-[#737373]">Deployment</p><p className="mt-3 text-2xl font-bold">{scenario.recommendation.deploymentModel}</p></article>
              <article className="border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-5"><p className="font-mono text-[10px] font-bold uppercase text-[#737373]">Monthly cost</p><p className="mt-3 text-2xl font-bold">{formatRupees(scenario.costs[scenario.costs.cheapestOption].total)}</p></article>
            </section>

            <section className="mt-5"><CostTable costs={scenario.costs} /></section>
            <section className="mt-5"><SimulationMetrics simulation={scenario.scaling} /></section>
            <section className="mt-5 border border-[#dddddd] p-5"><ScalingChart simulation={scenario.scaling} /></section>
          </>
        )}
      </main>
    </div>
  );
}
