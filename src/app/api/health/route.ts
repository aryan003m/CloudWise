import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const commit =
    process.env.VERCEL_GIT_COMMIT_SHA ??
    process.env.GIT_COMMIT_SHA ??
    "unknown";

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      {
        roll_no: "2500320100311",
        problem: 2,
        commit,
        database: "not configured",
      },
      { status: 503 }
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    console.error("Health check database query failed:", error);
    return NextResponse.json(
      {
        roll_no: "2500320100311",
        problem: 2,
        commit,
        database: "unavailable",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    roll_no: "2500320100311",
    problem: 2,
    commit,
    database: "connected",
  });
}
