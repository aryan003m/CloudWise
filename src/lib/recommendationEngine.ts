import type { DeploymentModel, Recommendation, WorkloadConfiguration } from "@/types";

export function recommendWorkload(workload: WorkloadConfiguration): Recommendation {
  const reasons: string[] = [];
  let serviceModel: Recommendation["serviceModel"];

  if (workload.requiresOsControl) {
    serviceModel = "IaaS";
    reasons.push("OS-level control requires direct infrastructure management.");
  } else if (workload.workloadType === "College ERP" && workload.users >= 50) {
    serviceModel = "SaaS";
    reasons.push("A College ERP is primarily a ready-to-use application for many users.");
  } else if (
    workload.workloadType === "Web application" ||
    workload.workloadType === "E-commerce" ||
    workload.workloadType === "Food delivery" ||
    workload.workloadType === "Custom workload"
  ) {
    serviceModel = "PaaS";
    reasons.push("Application deployment is the primary need and OS control is not required.");
  } else if (workload.workloadType === "Video streaming") {
    serviceModel = "PaaS";
    reasons.push("PaaS supports application scaling while avoiding OS administration.");
  } else {
    serviceModel = "SaaS";
    reasons.push("The workload is best handled as a ready-to-use managed service.");
  }

  let deploymentModel: DeploymentModel;
  if (workload.dataMustStayOnCampus) {
    deploymentModel = workload.requiresOsControl ? "Hybrid" : "Private";
    reasons.push(
      workload.requiresOsControl
        ? "Campus-restricted data and OS control indicate a hybrid deployment."
        : "Campus-restricted data indicates a private deployment."
    );
  } else if (workload.workloadType === "College ERP") {
    deploymentModel = "Community";
    reasons.push("A College ERP can use shared infrastructure for organizations with common requirements.");
  } else {
    deploymentModel = "Public";
    reasons.push("No campus data restriction favors a public cloud deployment.");
  }

  return { serviceModel, deploymentModel, reasons };
}
