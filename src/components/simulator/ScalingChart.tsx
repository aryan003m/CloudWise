"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ScalingSimulation } from "@/types";

export default function ScalingChart({ simulation }: { simulation: ScalingSimulation }) {
  return (
    <div className="h-[360px] w-full" role="img" aria-label="24-hour instance scaling chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={simulation.data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="#eeeeea" vertical={false} />
          <XAxis dataKey="hour" tick={{ fill: "#737373", fontSize: 11 }} label={{ value: "Hour", position: "insideBottom", offset: -4, fill: "#737373", fontSize: 11 }} />
          <YAxis allowDecimals={false} tick={{ fill: "#737373", fontSize: 11 }} label={{ value: "Instances", angle: -90, position: "insideLeft", fill: "#737373", fontSize: 11 }} />
          <Tooltip
            contentStyle={{ borderRadius: 0, border: "1px solid #dddddd", fontSize: 12 }}
            labelFormatter={(hour) => `Hour ${hour}`}
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
          <Line type="monotone" dataKey="desiredInstances" name="Desired instances" stroke="#171717" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="availableInstances" name="Available after delay" stroke="#d6c45a" strokeWidth={2} dot={false} />
          <Line type="stepAfter" dataKey="fixedInstances" name="Fixed peak provisioning" stroke="#737373" strokeWidth={2} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
