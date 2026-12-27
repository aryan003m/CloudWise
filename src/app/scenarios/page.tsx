"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import Header from "@/components/layout/Header";
import { formatRupees } from "@/lib/utils";

type Scenario = {
  id: string;
  name: string;
  workload: { name: string; users: number; workloadType: string; trafficCurve: number[] };
  recommendation: { serviceModel: string; deploymentModel: string };
  costs: { cheapestOption: string; potentialSavings: number; [key: string]: unknown };
  scaling: { moneySaved: number };
  createdAt: string;
};

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignored = false;
    fetch("/api/scenarios", { cache: "no-store" })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Unable to load scenarios.");
        if (!ignored) setScenarios(body.scenarios);
      })
      .catch((loadError) => {
        if (!ignored) setError(loadError instanceof Error ? loadError.message : "Unable to load scenarios.");
      })
      .finally(() => {
        if (!ignored) setLoading(false);
      });
    return () => { ignored = true; };
  }, []);

  async function deleteScenario(id: string) {
    if (!window.confirm("Delete this saved scenario?")) return;
    const response = await fetch(`/api/scenarios/${id}`, { method: "DELETE" });
    if (response.ok) {
      setScenarios((current) => current.filter((scenario) => scenario.id !== id));
      setSelectedIds((current) => current.filter((selectedId) => selectedId !== id));
    }
  }

  function toggleSelection(id: string) {
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((selectedId) => selectedId !== id);
      if (current.length === 2) return [current[1], id];
      return [...current, id];
    });
  }

  const compareHref =
    selectedIds.length === 2
      ? `/scenarios/compare?left=${encodeURIComponent(selectedIds[0])}&right=${encodeURIComponent(selectedIds[1])}`
      : null;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 flex flex-col gap-5 border-b border-[#dddddd] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Persistent scenarios</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Saved scenarios</h1>
          </div>
          <div className="flex gap-3">
            {compareHref ? (
              <Link href={compareHref} className="inline-flex h-12 items-center justify-center border border-[#111111] px-5 text-sm font-semibold">Compare selected</Link>
            ) : (
              <button type="button" disabled className="h-12 border border-[#dddddd] px-5 text-sm font-semibold text-[#737373] disabled:cursor-not-allowed">Select 2 to compare</button>
            )}
            <Link href="/workload" className="inline-flex h-12 items-center justify-center bg-[#111111] px-5 text-sm font-semibold text-white">Configure new</Link>
          </div>
        </section>

        {loading && <p className="border border-[#dddddd] p-6 text-sm text-[#737373]">Loading saved scenarios...</p>}
        {error && <p className="border-l-4 border-red-700 bg-red-50 p-5 text-sm text-red-800">{error}</p>}
        {!loading && !error && scenarios.length === 0 && (
          <p className="border border-[#dddddd] p-6 text-sm text-[#737373]">No scenarios have been saved yet.</p>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {scenarios.map((scenario) => {
            const cheapest = scenario.costs[scenario.costs.cheapestOption] as { total: number } | undefined;
            return (
              <article key={scenario.id} className="border border-[#dddddd] bg-white p-5">
                <label className="mb-4 flex cursor-pointer items-center gap-3 border-b border-[#dddddd] pb-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(scenario.id)}
                    onChange={() => toggleSelection(scenario.id)}
                    className="size-4 accent-[#d6c45a]"
                  />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">Select for comparison</span>
                </label>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold">{scenario.name}</p>
                    <p className="mt-1 text-xs text-[#737373]">{scenario.workload.workloadType} · {scenario.workload.users.toLocaleString("en-IN")} users</p>
                  </div>
                  <button type="button" onClick={() => void deleteScenario(scenario.id)} className="flex size-9 items-center justify-center border border-[#dddddd] hover:border-red-700 hover:text-red-700" aria-label={`Delete ${scenario.name}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#dddddd] pt-4">
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase text-[#737373]">Monthly cost</p>
                    <p className="mt-1 font-bold">{cheapest ? formatRupees(cheapest.total) : "—"}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase text-[#737373]">Elastic savings</p>
                    <p className="mt-1 font-bold">{formatRupees(scenario.scaling.moneySaved)}</p>
                  </div>
                </div>
                <Link href={`/scenarios/${scenario.id}`} className="mt-5 inline-flex h-10 items-center border border-[#111111] px-4 text-xs font-bold">Open scenario</Link>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
