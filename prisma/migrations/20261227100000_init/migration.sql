CREATE TABLE "Scenario" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "workload" JSONB NOT NULL,
    "trafficCurve" JSONB NOT NULL,
    "recommendation" JSONB NOT NULL,
    "costs" JSONB NOT NULL,
    "scaling" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Scenario_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Scenario_createdAt_idx" ON "Scenario"("createdAt");
