"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import CostTable from "@/components/comparison/CostTable";
import type { WorkloadConfiguration } from "@/types";
import { calculateCosts } from "@/lib/calculations/costCalculator";
import { formatRupees } from "@/lib/utils";

export default function ComparisonPage() {
  const [workload, setWorkload] = useState<WorkloadConfiguration | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("cloudwise-draft-workload");
      if (!saved) return;
      try { setWorkload(JSON.parse(saved) as WorkloadConfiguration); } catch { setWorkload(null); }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!workload) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Cost comparison</p>
          <h1 className="mt-3 text-4xl font-bold">No workload configured</h1>
          <Link href="/workload" className="mt-6 inline-flex h-12 items-center bg-[#111111] px-5 text-sm font-semibold text-white">Configure workload</Link>
        </main>
      </div>
    );
  }

  const costs = calculateCosts(workload);
  const cheapest = costs[costs.cheapestOption];
  const optionNames = {
    onDemandIaas: "On-demand IaaS",
    reservedIaas: "Reserved IaaS",
    paas: "PaaS",
    saas: "SaaS",
    onPremise: "On-premise",
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Step 03</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Cost comparison</h1>
          <p className="mt-3 text-sm text-[#737373]">{workload.name} · 30-day month · 720 hours</p>
        </section>

        <aside className="mb-5 border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Cheapest option</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-2xl font-bold">{optionNames[costs.cheapestOption]} · {formatRupees(cheapest.total)} / month</p>
            <p className="text-sm text-[#737373]">Potential savings versus the highest cost: {formatRupees(costs.potentialSavings)}</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#737373]">This is the lowest total of compute, ₹2/GB storage and ₹5/GB data transfer out.</p>
        </aside>

        <CostTable costs={costs} />

        <div className="mt-5 flex justify-end">
          <Link href="/simulator" className="inline-flex h-12 items-center bg-[#111111] px-5 text-sm font-semibold text-white">Open elasticity simulator</Link>
        </div>
      </main>
    </div>
  );
}
