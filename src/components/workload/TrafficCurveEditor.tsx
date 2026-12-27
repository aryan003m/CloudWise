"use client";

type Props = {
  values: number[];
  onChange: (values: number[]) => void;
};

export default function TrafficCurveEditor({ values, onChange }: Props) {
  function updateHour(hour: number, rawValue: string) {
    const nextValue = rawValue === "" ? 0 : Number(rawValue);
    const next = [...values];
    next[hour] = nextValue;
    onChange(next);
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {values.map((value, hour) => (
        <label key={hour} className="border border-[#dddddd] bg-white p-3">
          <span className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#737373]">
            Hour {hour.toString().padStart(2, "0")}
          </span>
          <input
            type="number"
            min={0}
            max={1000000}
            step={1}
            value={value}
            onChange={(event) => updateHour(hour, event.target.value)}
            className="h-10 w-full border-0 border-b border-[#bbbbbb] bg-transparent text-base font-semibold outline-none focus:border-[#d6c45a]"
            aria-label={`Requests per second at hour ${hour}`}
          />
          <span className="mt-1 block text-[10px] text-[#737373]">req/s</span>
        </label>
      ))}
    </div>
  );
}

