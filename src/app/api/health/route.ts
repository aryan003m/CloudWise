import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  let database = "not configured";
  let status = "degraded";

  if (process.env.DATABASE_URL) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      database = "connected";
      status = "ok";
    } catch {
      database = "unreachable";
      status = "degraded";
    }
  }

  return NextResponse.json(
    {
      status,
      service: "CloudWise",
      database,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
