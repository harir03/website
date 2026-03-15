import React from "react";

const stages = [
  { name: "Input", color: "#1a1a18", desc: "Upload 9 document types" },
  { name: "Workers", color: "#378ADD", desc: "Parallel document extraction" },
  { name: "Consolidator", color: "#1D9E75", desc: "Conflict & trust merge" },
  { name: "Validator", color: "#EF9F27", desc: "Schema & GSTIN checks" },
  { name: "Organizer", color: "#7F77DD", desc: "5 Cs mapping, ML metrics" },
  { name: "Research", color: "#D85A30", desc: "10-track external research" },
  { name: "Graph Reasoning", color: "#D4537E", desc: "5-pass Neo4j analysis" },
  { name: "Evidence", color: "#639922", desc: "Source-cited package" },
  { name: "Ticketing", color: "#1a1a18", desc: "Human-AI conflict resolution" },
  { name: "Score + CAM", color: "#1a1a18", desc: "0–850 score, CAM doc" },
  { name: "Decision Store", color: "#1a1a18", desc: "Permanent outcome log" },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-20 bg-[#0d1117] border-t border-[#30363d]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#f0f6fc] mb-8 text-center">Pipeline Architecture</h2>
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-[900px] justify-center items-center">
            {stages.map((stage, i) => (
              <React.Fragment key={stage.name}>
                <div
                  className="flex flex-col items-center min-w-[120px]"
                >
                  <div
                    className="rounded-lg px-4 py-3 text-center shadow"
                    style={{ background: stage.color, color: "#f0f6fc", border: "2px solid #30363d" }}
                  >
                    <div className="font-bold text-sm mb-1">{stage.name}</div>
                    <div className="text-xs text-[#8b949e]">{stage.desc}</div>
                  </div>
                </div>
                {i < stages.length - 1 && (
                  <div className="w-8 h-1 bg-[#30363d] rounded-full mx-1" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
