import { NextResponse } from "next/server";
import { validateWorkload } from "@/lib/validation";
import { recommendWorkload } from "@/lib/recommendationEngine";
import { calculateCosts } from "@/lib/calculations/costCalculator";
import { simulateScaling } from "@/lib/calculations/scalingSimulator";
import type { WorkloadConfiguration } from "@/types";

export async function POST(request: Request) {
  let workload: WorkloadConfiguration;
  try {
    workload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!workload || typeof workload !== "object") {
    return NextResponse.json({ error: "Workload configuration is required." }, { status: 400 });
  }

  const errors = validateWorkload(workload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Invalid workload configuration.", details: errors }, { status: 400 });
  }

  return NextResponse.json({
    recommendation: recommendWorkload(workload),
    costs: calculateCosts(workload),
    scaling: simulateScaling(workload),
  });
}
