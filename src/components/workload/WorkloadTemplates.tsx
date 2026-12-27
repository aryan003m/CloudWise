"use client";

import { TRAFFIC_TEMPLATES, type TrafficTemplate } from "@/lib/config";

type Props = {
  selectedId: string;
  onSelect: (template: TrafficTemplate) => void;
};

export default function WorkloadTemplates({ selectedId, onSelect }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {TRAFFIC_TEMPLATES.map((template) => (
        <button
          key={template.id}
          type="button"
          onClick={() => onSelect(template)}
          className={`min-h-28 border p-4 text-left transition-colors ${
            selectedId === template.id
              ? "border-[#d6c45a] bg-[#f8f8f5]"
              : "border-[#dddddd] bg-white hover:border-[#a7a7a7]"
          }`}
        >
          <span className="block text-sm font-bold">{template.name}</span>
          <span className="mt-2 block text-xs leading-5 text-[#737373]">{template.description}</span>
        </button>
      ))}
    </div>
  );
}

