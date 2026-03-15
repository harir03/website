const metrics = [
  { label: "15–21 days → <4 minutes", desc: "Time saved" },
  { label: "9 documents", desc: "Parallel processing" },
  { label: "10 research tracks", desc: "External intelligence" },
  { label: "5 reasoning passes", desc: "Graph analysis" },
  { label: "3 ML models", desc: "Fraud + anomaly detection" },
  { label: "0–850 score", desc: "Output precision" },
];

export default function MetricsSection() {
  return (
    <section className="py-20 bg-[#161b22] border-t border-[#30363d]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#f0f6fc] mb-8 text-center">Impact Metrics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {metrics.map((m, i) => (
            <div key={i} className="rounded-xl bg-[#0d1117] border border-[#30363d] p-6 shadow flex flex-col items-center">
              <div className="text-2xl font-bold text-[#4ade80] mb-2">{m.label}</div>
              <div className="text-[#8b949e] text-sm">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
