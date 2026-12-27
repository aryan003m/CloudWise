import Header from "@/components/layout/Header";
import WorkloadForm from "@/components/workload/WorkloadForm";

export const metadata = {
  title: "Workload Configuration | CloudWise",
};

export default function WorkloadPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">
        <section className="mb-8 border-b border-[#dddddd] pb-7">
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#737373]">Step 01</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Configure workload</h1>
        </section>
        <WorkloadForm />
      </main>
    </div>
  );
}
