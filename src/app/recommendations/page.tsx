"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import RecommendationCard from "@/components/recommendations/RecommendationCard";
import type { WorkloadConfiguration } from "@/types";
import { recommendWorkload } from "@/lib/recommendationEngine";

export default function RecommendationsPage() {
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
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Recommendation engine</p>
          <h1 className="mt-3 text-4xl font-bold">No workload configured</h1>
          <Link href="/workload" className="mt-6 inline-flex h-12 items-center bg-[#111111] px-5 text-sm font-semibold text-white">Configure workload</Link>
        </main>
      </div>
    );
  }

  const recommendation = recommendWorkload(workload);
  const peak = Math.max(...workload.trafficCurve);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Step 02</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Recommendations</h1>
          <p className="mt-3 text-sm text-[#737373]">{workload.name} · {workload.users.toLocaleString("en-IN")} users · Peak {peak} req/s</p>
        </section>

        <RecommendationCard recommendation={recommendation} />

        <section className="mt-5 border border-[#dddddd] p-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Why this recommendation</p>
          <ol className="mt-5 space-y-3">
            {recommendation.reasons.map((reason, index) => (
              <li key={reason} className="flex gap-4 border-b border-[#eeeeee] pb-3 text-sm leading-6">
                <span className="font-mono text-xs font-bold text-[#8d7b20]">{String(index + 1).padStart(2, "0")}</span>
                <span>{reason}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-5 flex justify-end">
          <Link href="/comparison" className="inline-flex h-12 items-center bg-[#111111] px-5 text-sm font-semibold text-white">Compare monthly costs</Link>
        </div>
      </main>
    </div>
  );
}
