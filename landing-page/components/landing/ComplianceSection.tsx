import { FaUniversity, FaBalanceScale, FaGavel, FaFileInvoice, FaIdCard } from "react-icons/fa";

const compliance = [
  { icon: <FaUniversity className="w-5 h-5 text-[#4ade80]" />, label: "RBI", desc: "Wilful defaulter check + audit trail" },
  { icon: <FaBalanceScale className="w-5 h-5 text-[#7F77DD]" />, label: "SEBI", desc: "Undisclosed RPT auto-flagging" },
  { icon: <FaGavel className="w-5 h-5 text-[#D4537E]" />, label: "PMLA", desc: "Suspicious transaction triggers" },
  { icon: <FaFileInvoice className="w-5 h-5 text-[#EF9F27]" />, label: "IBC/MCA", desc: "NCLT filing hard scoring cap" },
  { icon: <FaIdCard className="w-5 h-5 text-[#D85A30]" />, label: "GSTIN", desc: "Live GSTIN verification" },
];

export default function ComplianceSection() {
  return (
    <section className="py-16 bg-[#0d1117] border-t border-[#30363d]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-[#f0f6fc] mb-8 text-center">Regulatory Compliance</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {compliance.map((c, i) => (
            <div key={i} className="flex flex-col items-center bg-[#161b22] border border-[#30363d] rounded-lg px-5 py-4 min-w-[120px]">
              <div className="mb-2">{c.icon}</div>
              <div className="font-bold text-[#f0f6fc] text-sm mb-1">{c.label}</div>
              <div className="text-[#8b949e] text-xs text-center">{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
