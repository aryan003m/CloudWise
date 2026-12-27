import type { WorkloadConfiguration, WorkloadType } from "@/types";

const workloadTypes: WorkloadType[] = [
  "College ERP",
  "Web application",
  "E-commerce",
  "Food delivery",
  "Video streaming",
  "Custom workload",
];

export function validateWorkload(input: WorkloadConfiguration): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.name.trim()) errors.name = "Workload name is required.";
  if (!Number.isInteger(input.users) || input.users < 1 || input.users > 1_000_000) {
    errors.users = "Users must be a whole number between 1 and 1,000,000.";
  }
  if (!workloadTypes.includes(input.workloadType)) errors.workloadType = "Select a valid workload type.";
  if (!Number.isFinite(input.storageGb) || input.storageGb < 0 || input.storageGb > 1_000_000) {
    errors.storageGb = "Storage must be between 0 and 1,000,000 GB.";
  }
  if (!Number.isFinite(input.dataTransferGb) || input.dataTransferGb < 0 || input.dataTransferGb > 1_000_000) {
    errors.dataTransferGb = "Data transfer must be between 0 and 1,000,000 GB.";
  }
  if (
    input.trafficCurve.length !== 24 ||
    input.trafficCurve.some((value) => !Number.isFinite(value) || value < 0 || value > 1_000_000)
  ) {
    errors.trafficCurve = "Enter exactly 24 hourly values between 0 and 1,000,000 requests/second.";
  }

  return errors;
}

