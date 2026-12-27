"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import ScalingChart from "@/components/simulator/ScalingChart";
import SimulationMetrics from "@/components/simulator/SimulationMetrics";
import TrafficCurveEditor from "@/components/workload/TrafficCurveEditor";
import type { ScalingSimulation, WorkloadConfiguration } from "@/types";
import { simulateScaling } from "@/lib/calculations/scalingSimulator";

export default function SimulatorPage() {
  const [workload, setWorkload] = useState<WorkloadConfiguration | null>(null);
  const [trafficCurve, setTrafficCurve] = useState<number[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("cloudwise-draft-workload");
      if (!saved) return;
      try {
        const draft = JSON.parse(saved) as WorkloadConfiguration;
        setWorkload(draft);
        setTrafficCurve(draft.trafficCurve);
      } catch {
        setWorkload(null);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!workload) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Elasticity simulator</p>
          <h1 className="mt-3 text-4xl font-bold">No workload configured</h1>
          <Link href="/workload" className="mt-6 inline-flex h-12 items-center bg-[#111111] px-5 text-sm font-semibold text-white">Configure workload</Link>
        </main>
      </div>
    );
  }

  const currentWorkload: WorkloadConfiguration = { ...workload, trafficCurve };
  const simulation: ScalingSimulation = simulateScaling(currentWorkload);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Step 04</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Elasticity simulator</h1>
          <p className="mt-3 text-sm text-[#737373]">{workload.name} · Edit traffic below to recalculate immediately</p>
        </section>

        <SimulationMetrics simulation={simulation} />

        <section className="mt-5 border border-[#dddddd] p-5 sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">24-hour instance curve</p>
              <p className="mt-2 text-sm text-[#737373]">Desired instances use 70% utilization with a one-hour scale-up delay.</p>
            </div>
            <p className="font-mono text-xs font-bold uppercase text-[#737373]">
              {simulation.instanceSize} · {simulation.instanceCapacity} req/s · ₹{simulation.hourlyRate}/hour
            </p>
          </div>
          <ScalingChart simulation={simulation} />
        </section>

        <section className="mt-5 border border-[#dddddd] p-5 sm:p-6">
          <p className="mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Interactive traffic curve</p>
          <TrafficCurveEditor values={trafficCurve} onChange={setTrafficCurve} />
        </section>

        <aside className="mt-5 border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Scaling assumptions</p>
          <p className="mt-3 text-sm leading-7 text-[#737373]">
            Each hour is provisioned for 70% of the selected IaaS capacity. Scaling requests become available in the following hour. Scale-down is immediate and is not counted as an SLA breach. Available instance capacity is compared with the desired instances; over-provisioning waste is the difference between peak-fixed and elastic instance-hours as a percentage of peak-fixed instance-hours.
          </p>
        </aside>
      </main>
    </div>
  );
}
