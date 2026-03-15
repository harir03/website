import { FaRobot, FaChartLine, FaComments, FaSearch, FaFileAlt, FaBrain } from "react-icons/fa";

const features = [
  {
    icon: <FaRobot className="w-7 h-7 text-[#378ADD]" />, title: "9 Parallel Document Workers",
    body: "Processes Annual Reports, Bank Statements, GST Returns, ITR, Legal Notices, Board Minutes, Shareholding, Rating Reports, and Site Visit Notes simultaneously. Each worker uses a specialist parser — no shared logic."
  },
  {
    icon: <FaChartLine className="w-7 h-7 text-[#7F77DD]" />, title: "3-Model ML Anomaly Suite",
    body: "DOMINANT GNN detects circular trading and shell company networks. Isolation Forest catches financial ratio anomalies. FinBERT reads management narrative text for buried risk signals."
  },
  {
    icon: <FaComments className="w-7 h-7 text-[#4ade80]" />, title: "Live Thinking Chatbot",
    body: "Every AI decision broadcast in real time via Redis Pub/Sub → WebSocket → React UI. The credit officer watches every reasoning step live, with color-coded event types."
  },
  {
    icon: <FaSearch className="w-7 h-7 text-[#D85A30]" />, title: "10-Track External Intelligence",
    body: "Simultaneous scraping of MCA21 director networks, all Indian courts via NJDG, SEBI enforcement orders, RBI defaulter lists, and 5 web research APIs. 5-tier trust verification on every result."
  },
  {
    icon: <FaFileAlt className="w-7 h-7 text-[#EF9F27]" />, title: "0–850 Credit Score + Full CAM",
    body: "INTELLI-CREDIT Score with hard block caps for wilful defaulters and NCLT filings. Claude Sonnet generates a complete Credit Appraisal Memorandum with inline citations in Word and PDF format."
  },
  {
    icon: <FaBrain className="w-7 h-7 text-[#639922]" />, title: "Self-Improving Knowledge Base",
    body: "Every resolved ticket and loan outcome feeds back into ChromaDB. The system surfaces proven precedents for similar future cases. Gets measurably better with every case — without manual retraining."
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-[#161b22] border-t border-[#30363d]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#f0f6fc] mb-8 text-center">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="rounded-xl bg-[#0d1117] border border-[#30363d] p-6 shadow flex flex-col items-start h-full">
              <div className="mb-4">{f.icon}</div>
              <div className="font-bold text-lg text-[#f0f6fc] mb-2">{f.title}</div>
              <div className="text-[#8b949e] text-sm">{f.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
