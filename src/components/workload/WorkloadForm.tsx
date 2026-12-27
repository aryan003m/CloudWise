"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, LoaderCircle } from "lucide-react";
import type { WorkloadConfiguration, WorkloadType } from "@/types";
import { TRAFFIC_TEMPLATES } from "@/lib/config";
import { validateWorkload } from "@/lib/validation";
import TrafficCurveEditor from "./TrafficCurveEditor";
import WorkloadTemplates from "./WorkloadTemplates";

const workloadTypes: WorkloadType[] = [
  "College ERP",
  "Web application",
  "E-commerce",
  "Food delivery",
  "Video streaming",
  "Custom workload",
];

export default function WorkloadForm() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState("steady");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [scenarioName, setScenarioName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [workload, setWorkload] = useState<WorkloadConfiguration>({
    name: "",
    users: 800,
    workloadType: "College ERP",
    storageGb: 500,
    dataTransferGb: 1000,
    requiresOsControl: false,
    dataMustStayOnCampus: false,
    trafficCurve: TRAFFIC_TEMPLATES[0].curve,
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const savedDraft = sessionStorage.getItem("cloudwise-draft-workload");
      if (!savedDraft) return;

      try {
        const draft = JSON.parse(savedDraft) as WorkloadConfiguration;
        setWorkload(draft);
        setSelectedTemplate("");
      } catch {
        sessionStorage.removeItem("cloudwise-draft-workload");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function update<K extends keyof WorkloadConfiguration>(key: K, value: WorkloadConfiguration[K]) {
    setSaved(false);
    setWorkload((current) => ({ ...current, [key]: value }));
  }

  function reviewWorkload(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validateWorkload(workload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSaving(true);
    sessionStorage.setItem("cloudwise-draft-workload", JSON.stringify(workload));
    setSaved(true);
    setIsSaving(false);
    window.dispatchEvent(new Event("cloudwise-workload-updated"));
  }

  async function saveScenario() {
    const name = scenarioName.trim() || workload.name.trim();
    if (!name) {
      setSaveMessage("Enter a scenario name or workload name before saving.");
      return;
    }
    setIsSaving(true);
    setSaveMessage("");
    try {
      const response = await fetch("/api/scenarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, workload }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Unable to save scenario.");
      setSaved(true);
      setSaveMessage(`Saved as “${name}”.`);
      router.push(`/scenarios/${body.scenario.id}`);
    } catch (error) {
      setSaveMessage(error instanceof Error ? error.message : "Unable to save scenario.");
    } finally {
      setIsSaving(false);
    }
  }

  const peakTraffic = Math.max(...workload.trafficCurve);

  return (
    <form onSubmit={reviewWorkload} className="space-y-5">
      <section className="border border-[#dddddd] p-5 sm:p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Workload details</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Workload name</span>
            <input
              value={workload.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="e.g. Campus ERP"
              className="h-12 w-full border border-[#dddddd] px-4 outline-none focus:border-[#d6c45a]"
            />
            {errors.name && <span className="mt-2 block text-xs text-red-700">{errors.name}</span>}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Number of users</span>
            <input
              type="number"
              min={1}
              max={1000000}
              value={workload.users}
              onChange={(event) => update("users", Number(event.target.value))}
              className="h-12 w-full border border-[#dddddd] px-4 outline-none focus:border-[#d6c45a]"
            />
            {errors.users && <span className="mt-2 block text-xs text-red-700">{errors.users}</span>}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Workload type</span>
            <select
              value={workload.workloadType}
              onChange={(event) => update("workloadType", event.target.value as WorkloadType)}
              className="h-12 w-full border border-[#dddddd] bg-white px-4 outline-none focus:border-[#d6c45a]"
            >
              {workloadTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
            {errors.workloadType && <span className="mt-2 block text-xs text-red-700">{errors.workloadType}</span>}
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Storage (GB)</span>
              <input
                type="number"
                min={0}
                max={1000000}
                value={workload.storageGb}
                onChange={(event) => update("storageGb", Number(event.target.value))}
                className="h-12 w-full border border-[#dddddd] px-4 outline-none focus:border-[#d6c45a]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold">Transfer / mo (GB)</span>
              <input
                type="number"
                min={0}
                max={1000000}
                value={workload.dataTransferGb}
                onChange={(event) => update("dataTransferGb", Number(event.target.value))}
                className="h-12 w-full border border-[#dddddd] px-4 outline-none focus:border-[#d6c45a]"
              />
            </label>
          </div>
        </div>

        {(errors.storageGb || errors.dataTransferGb) && (
          <p className="mt-3 text-xs text-red-700">{errors.storageGb || errors.dataTransferGb}</p>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="flex min-h-20 cursor-pointer items-center justify-between border border-[#dddddd] p-4">
            <span>
              <span className="block text-sm font-semibold">Requires OS-level control?</span>
              <span className="mt-1 block text-xs text-[#737373]">Custom operating system configuration</span>
            </span>
            <input type="checkbox" checked={workload.requiresOsControl} onChange={(event) => update("requiresOsControl", event.target.checked)} className="size-5 accent-[#d6c45a]" />
          </label>
          <label className="flex min-h-20 cursor-pointer items-center justify-between border border-[#dddddd] p-4">
            <span>
              <span className="block text-sm font-semibold">Data must stay on campus?</span>
              <span className="mt-1 block text-xs text-[#737373]">Local or controlled data location</span>
            </span>
            <input type="checkbox" checked={workload.dataMustStayOnCampus} onChange={(event) => update("dataMustStayOnCampus", event.target.checked)} className="size-5 accent-[#d6c45a]" />
          </label>
        </div>
      </section>

      <section className="border border-[#dddddd] p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Traffic distribution</p>
            <p className="mt-2 text-sm text-[#737373]">Choose a template or edit all 24 hourly values.</p>
          </div>
          <div className="font-mono text-xs font-bold uppercase">
            Peak: <span className="text-[#8d7b20]">{peakTraffic} req/s</span>
          </div>
        </div>
        <WorkloadTemplates
          selectedId={selectedTemplate}
          onSelect={(template) => {
            setSelectedTemplate(template.id);
            update("trafficCurve", [...template.curve]);
          }}
        />

        <div className="mt-5">
          <TrafficCurveEditor
            values={workload.trafficCurve}
            onChange={(values) => {
              setSelectedTemplate("");
              update("trafficCurve", values);
            }}
          />
          {errors.trafficCurve && <p className="mt-3 text-xs text-red-700">{errors.trafficCurve}</p>}
        </div>
      </section>

      <div className="flex flex-col gap-3 border-t border-[#dddddd] pt-5 sm:flex-row sm:justify-end">
        {saveMessage && <p className="mr-auto self-center text-sm text-[#737373]">{saveMessage}</p>}
        <label className="flex h-12 items-center gap-2 sm:mr-auto">
          <span className="sr-only">Scenario name</span>
          <input
            value={scenarioName}
            onChange={(event) => setScenarioName(event.target.value)}
            placeholder="Scenario name"
            className="h-12 w-full border border-[#dddddd] px-4 outline-none focus:border-[#d6c45a] sm:w-52"
          />
          <button type="button" onClick={saveScenario} disabled={isSaving} className="h-12 shrink-0 border border-[#111111] px-4 text-sm font-semibold hover:bg-[#f8f8f5] disabled:opacity-60">
            Save scenario
          </button>
        </label>
        {saved && (
          <button type="button" onClick={() => router.push("/recommendations")} className="inline-flex h-12 items-center justify-center gap-2 border border-[#dddddd] px-5 text-sm font-semibold hover:bg-[#f8f8f5]">
            <Check size={16} />
            View recommendations
          </button>
        )}
        <button type="submit" disabled={isSaving} className="inline-flex h-12 items-center justify-center gap-2 bg-[#111111] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#333333] disabled:opacity-60">
          {isSaving && <LoaderCircle size={16} className="animate-spin" />}
          Review workload
        </button>
      </div>
    </form>
  );
}
