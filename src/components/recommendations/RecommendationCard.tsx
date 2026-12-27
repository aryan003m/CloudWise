import type { DeploymentModel, Recommendation, ServiceModel } from "@/types";

type Props = {
  recommendation: Recommendation;
};

export default function RecommendationCard({ recommendation }: Props) {
  return (
    <section className="grid gap-5 lg:grid-cols-2">
      <article className="border border-[#dddddd] p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Recommended service model</p>
        <p className="mt-4 text-4xl font-bold">{recommendation.serviceModel}</p>
        <p className="mt-3 text-sm text-[#737373]">{serviceDescription(recommendation.serviceModel)}</p>
      </article>
      <article className="border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">Recommended deployment</p>
        <p className="mt-4 text-4xl font-bold">{recommendation.deploymentModel}</p>
        <p className="mt-3 text-sm text-[#737373]">{deploymentDescription(recommendation.deploymentModel)}</p>
      </article>
    </section>
  );
}

function serviceDescription(model: ServiceModel) {
  if (model === "IaaS") return "Maximum operating-system and infrastructure control.";
  if (model === "PaaS") return "Managed infrastructure with application deployment responsibility.";
  return "Ready-to-use managed application with minimal infrastructure responsibility.";
}

function deploymentDescription(model: DeploymentModel) {
  if (model === "Private") return "Exclusive infrastructure for campus-controlled data.";
  if (model === "Hybrid") return "A private campus component combined with controlled cloud resources.";
  if (model === "Community") return "Shared infrastructure for organizations with common requirements.";
  return "Shared public infrastructure for workloads without campus data restrictions.";
}
