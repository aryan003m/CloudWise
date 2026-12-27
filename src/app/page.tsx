"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Cloud, Gauge, IndianRupee, Users } from "lucide-react";
import Header from "@/components/layout/Header";
import type { WorkloadConfiguration } from "@/types";
import { recommendWorkload } from "@/lib/recommendationEngine";
import { calculateCosts } from "@/lib/calculations/costCalculator";
import { formatRupees } from "@/lib/utils";

export default function Home() {
  const [workload, setWorkload] = useState<WorkloadConfiguration | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem("cloudwise-draft-workload");
      if (!saved) return;
      try { setWorkload(JSON.parse(saved) as WorkloadConfiguration); } catch { setWorkload(null); }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const recommendation = workload ? recommendWorkload(workload) : null;
  const costs = workload ? calculateCosts(workload) : null;
  const peak = workload ? Math.max(...workload.trafficCurve) : 0;
  const cheapest = costs ? costs[costs.cheapestOption].total : null;
  const cards = [
    { label: "Selected workload", value: workload?.name || "Not configured", icon: Cloud, detail: workload?.workloadType || "Add a workload to begin" },
    { label: "Service model", value: recommendation?.serviceModel || "Awaiting input", icon: Gauge, detail: recommendation?.deploymentModel || "IaaS, PaaS or SaaS" },
    { label: "Est. monthly cost", value: cheapest === null ? "—" : formatRupees(cheapest), icon: IndianRupee, detail: costs ? `Savings: ${formatRupees(costs.potentialSavings)}` : "Calculated from traffic" },
    { label: "Est. users", value: workload?.users.toLocaleString("en-IN") || "—", icon: Users, detail: workload ? `Peak traffic: ${peak} req/s` : "No workload selected" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 flex flex-col gap-5 border-b border-[#dddddd] pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Infrastructure overview</p>
            <h1 className="text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl">Cloud Advisor</h1>
          </div>
          <Link href="/workload" className="inline-flex h-12 items-center justify-center gap-2 bg-[#111111] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#333333]">
            Configure workload
            <ArrowRight size={17} />
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.label} className="border border-[#dddddd] bg-white p-5 transition-transform hover:-translate-y-0.5">
                <div className="mb-8 flex items-start justify-between">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">{card.label}</p>
                  <div className="flex size-9 items-center justify-center border border-[#d6c45a] bg-[#f8f8f5]">
                    <Icon size={17} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#171717]">{card.value}</p>
                <p className="mt-2 text-sm text-[#737373]">{card.detail}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
          <article className="border border-[#dddddd] p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Decision status</p>
            <h2 className="mt-3 text-2xl font-bold">Start with your workload</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#737373]">
              Configure users, storage, traffic and campus requirements. CloudWise will calculate every cost model and explain the recommendation.
            </p>
            <div className="mt-6 h-2 overflow-hidden bg-[#f1f1ed]">
              <div className="h-full w-1/5 bg-[#d6c45a]" />
            </div>
          </article>

          <aside className="border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Cost assumption</p>
            <p className="mt-3 text-lg font-bold">30-day month</p>
            <p className="mt-2 text-sm leading-6 text-[#737373]">All calculations use a 720-hour month and the fictional ABES Cloud rate card.</p>
          </aside>
        </section>
      </main>
    </div>
  );
}
