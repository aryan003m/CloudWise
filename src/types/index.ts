export type WorkloadType =
  | "College ERP"
  | "Web application"
  | "E-commerce"
  | "Food delivery"
  | "Video streaming"
  | "Custom workload";

export interface WorkloadConfiguration {
  name: string;
  users: number;
  workloadType: WorkloadType;
  storageGb: number;
  dataTransferGb: number;
  requiresOsControl: boolean;
  dataMustStayOnCampus: boolean;
  trafficCurve: number[];
}

export type ServiceModel = "IaaS" | "PaaS" | "SaaS";
export type DeploymentModel = "Public" | "Private" | "Hybrid" | "Community";

export interface Recommendation {
  serviceModel: ServiceModel;
  deploymentModel: DeploymentModel;
  reasons: string[];
}

export interface CostBreakdown {
  compute: number;
  storage: number;
  dataTransfer: number;
  total: number;
  instances?: number;
  details: string;
}

export interface CostComparison {
  onDemandIaas: CostBreakdown;
  reservedIaas: CostBreakdown;
  paas: CostBreakdown;
  saas: CostBreakdown;
  onPremise: CostBreakdown;
  cheapestOption: "onDemandIaas" | "reservedIaas" | "paas" | "saas" | "onPremise";
  requiredInstances: number;
  instanceSize: "Small" | "Medium" | "Large";
  potentialSavings: number;
}

export interface ScalingDataPoint {
  hour: number;
  traffic: number;
  desiredInstances: number;
  availableInstances: number;
  fixedInstances: number;
  slaBreach: boolean;
}

export interface ScalingSimulation {
  trafficCurve: number[];
  targetUtilization: number;
  minimumInstances: number;
  scaleUpDelayHours: number;
  instanceCapacity: number;
  hourlyRate: number;
  instanceSize: "Small" | "Medium" | "Large";
  data: ScalingDataPoint[];
  totalInstancesUsed: number;
  peakInstances: number;
  slaBreachHours: number[];
  overProvisioningWastePercent: number;
  elasticScalingCost: number;
  fixedProvisioningCost: number;
  moneySaved: number;
}

