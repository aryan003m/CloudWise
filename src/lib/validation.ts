import type { WorkloadConfiguration } from "@/types";

const workloadTypes: readonly string[] = [
  "College ERP",
  "Web application",
  "E-commerce",
  "Food delivery",
  "Video streaming",
  "Custom workload",
];

export function validateWorkload(input: unknown): Record<string, string> {
  const errors: Record<string, string> = {};
  const workload =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Partial<WorkloadConfiguration>)
      : null;

  if (!workload) return { workload: "A valid workload configuration is required." };
  if (typeof workload.name !== "string" || !workload.name.trim()) errors.name = "Workload name is required.";
  if (
    typeof workload.users !== "number" ||
    !Number.isInteger(workload.users) ||
    workload.users < 1 ||
    workload.users > 1_000_000
  ) {
    errors.users = "Users must be a whole number between 1 and 1,000,000.";
  }
  if (typeof workload.workloadType !== "string" || !workloadTypes.includes(workload.workloadType)) {
    errors.workloadType = "Select a valid workload type.";
  }
  if (typeof workload.storageGb !== "number" || !Number.isFinite(workload.storageGb) || workload.storageGb < 0 || workload.storageGb > 1_000_000) {
    errors.storageGb = "Storage must be between 0 and 1,000,000 GB.";
  }
  if (typeof workload.dataTransferGb !== "number" || !Number.isFinite(workload.dataTransferGb) || workload.dataTransferGb < 0 || workload.dataTransferGb > 1_000_000) {
    errors.dataTransferGb = "Data transfer must be between 0 and 1,000,000 GB.";
  }
  if (
    !Array.isArray(workload.trafficCurve) ||
    workload.trafficCurve.length !== 24 ||
    workload.trafficCurve.some((value) => typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1_000_000)
  ) {
    errors.trafficCurve = "Enter exactly 24 hourly values between 0 and 1,000,000 requests/second.";
  }
  if (typeof workload.requiresOsControl !== "boolean") errors.requiresOsControl = "Choose whether OS-level control is required.";
  if (typeof workload.dataMustStayOnCampus !== "boolean") errors.dataMustStayOnCampus = "Choose whether data must stay on campus.";

  return errors;
}

