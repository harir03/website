const phases = [
  { phase: "Phase 1", title: "Hackathon Prototype (Now)", desc: "All core pipeline logic, live demo, full explainability." },
  { phase: "Phase 2", title: "Pilot Deployment", desc: "3–6 months, 50 apps/month, Perfios + Signzy integration." },
  { phase: "Phase 3", title: "Enterprise Production", desc: "12 months, 1000+ apps/month, auto-scaling on AWS/GCP/Azure." },
];

export default function RoadmapSection() {
  return (
    <section className="py-20 bg-[#161b22] border-t border-[#30363d]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#f0f6fc] mb-8 text-center">Phase Roadmap</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {phases.map((p, i) => (
            <div key={i} className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-xl p-6 shadow flex flex-col items-center">
              <div className="text-[#4ade80] font-bold text-lg mb-2">{p.phase}</div>
              <div className="text-[#f0f6fc] font-semibold mb-1 text-center">{p.title}</div>
              <div className="text-[#8b949e] text-sm text-center">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
