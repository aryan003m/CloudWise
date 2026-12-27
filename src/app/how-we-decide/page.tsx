import Header from "@/components/layout/Header";

const serviceRules = [
  ["IaaS", "OS-level control is required or custom infrastructure configuration is needed."],
  ["PaaS", "Application deployment is the primary need and OS control is unnecessary."],
  ["SaaS", "Users need a ready-to-use application and infrastructure management is unnecessary."],
];

const deploymentRules = [
  ["Private", "Data must stay on campus and OS-level control is not required."],
  ["Hybrid", "Data must stay on campus while some work needs OS-level control."],
  ["Community", "Organizations share infrastructure for common requirements, such as a College ERP."],
  ["Public", "There is no campus data restriction."],
];

export default function HowWeDecidePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Transparent decision rules</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">How we decide</h1>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="border border-[#dddddd] p-6">
            <h2 className="text-2xl font-bold">Service model rules</h2>
            <div className="mt-5 space-y-3">
              {serviceRules.map(([model, rule]) => (
                <article key={model} className="border-t border-[#dddddd] pt-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#8d7b20]">{model}</p>
                  <p className="mt-2 text-sm leading-6 text-[#737373]">{rule}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="border border-[#dddddd] p-6">
            <h2 className="text-2xl font-bold">Deployment rules</h2>
            <div className="mt-5 space-y-3">
              {deploymentRules.map(([model, rule]) => (
                <article key={model} className="border-t border-[#dddddd] pt-4">
                  <p className="font-mono text-xs font-bold uppercase text-[#8d7b20]">{model}</p>
                  <p className="mt-2 text-sm leading-6 text-[#737373]">{rule}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-5 border-l-4 border-[#d6c45a] bg-[#f8f8f5] p-6">
          <h2 className="text-xl font-bold">Cost rules</h2>
          <p className="mt-3 text-sm leading-7 text-[#737373]">
            All estimates use a 720-hour month. IaaS uses Small, Medium or Large VMs according to peak traffic, reserved IaaS receives a 40% compute discount, PaaS uses 150 req/s instances, SaaS is ₹150 per user, and on-premise is ₹240,000/36 plus ₹3,000 monthly. Storage is ₹2 per GB and data transfer out is ₹5 per GB.
          </p>
        </section>
      </main>
    </div>
  );
}
