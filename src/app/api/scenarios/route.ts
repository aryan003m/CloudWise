import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { validateWorkload } from "@/lib/validation";
import { recommendWorkload } from "@/lib/recommendationEngine";
import { calculateCosts } from "@/lib/calculations/costCalculator";
import { simulateScaling } from "@/lib/calculations/scalingSimulator";
import type { WorkloadConfiguration } from "@/types";

export async function GET() {
  try {
    const scenarios = await prisma.scenario.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        workload: true,
        trafficCurve: true,
        recommendation: true,
        costs: true,
        scaling: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ scenarios });
  } catch (error) {
    console.error("Failed to list scenarios:", error);
    return NextResponse.json(
      { error: "Database unavailable. Configure DATABASE_URL and initialize the Neon schema." },
      { status: 503 }
    );
  }
}

export async function POST(request: Request) {
  let body: { name?: string; workload?: WorkloadConfiguration };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const name = body.name?.trim();
  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Scenario name is required and must be 120 characters or fewer." }, { status: 400 });
  }
  if (!body.workload) {
    return NextResponse.json({ error: "Workload configuration is required." }, { status: 400 });
  }

  const errors = validateWorkload(body.workload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Invalid workload configuration.", details: errors }, { status: 400 });
  }

  const recommendation = recommendWorkload(body.workload);
  const costs = calculateCosts(body.workload);
  const scaling = simulateScaling(body.workload);

  try {
    const scenario = await prisma.scenario.create({
      data: {
        name,
        workload: body.workload as object,
        trafficCurve: body.workload.trafficCurve,
        recommendation: recommendation as object,
        costs: costs as object,
        scaling: scaling as object,
      },
    });
    return NextResponse.json({ scenario }, { status: 201 });
  } catch (error) {
    console.error("Failed to save scenario:", error);
    return NextResponse.json(
      { error: "Database unavailable. Configure DATABASE_URL and initialize the Neon schema." },
      { status: 503 }
    );
  }
}
