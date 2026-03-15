const techGroups = [
  {
    label: "LLM & Agents",
    items: ["Claude Sonnet 4", "Claude Haiku 3.5", "LangGraph", "LangChain", "LangSmith"],
    color: "#4ade80"
  },
  {
    label: "ML Models",
    items: ["DOMINANT GNN", "Isolation Forest", "FinBERT", "PyTorch Geometric", "HuggingFace"],
    color: "#7F77DD"
  },
  {
    label: "Document Parsing",
    items: ["Unstructured.io", "Camelot", "PyMuPDF", "Tesseract", "spaCy", "GLiNER"],
    color: "#378ADD"
  },
  {
    label: "Databases",
    items: ["PostgreSQL 15", "Neo4j CE", "Elasticsearch 8", "ChromaDB", "Redis 7"],
    color: "#EF9F27"
  },
  {
    label: "API & Queue",
    items: ["FastAPI", "Pydantic v2", "Celery 5", "Docker Compose", "Nginx"],
    color: "#D4537E"
  },
  {
    label: "Research APIs",
    items: ["Tavily", "Exa", "SerpAPI", "MCA21", "NJDG", "SEBI", "BeautifulSoup"],
    color: "#D85A30"
  },
];

export default function TechStackSection() {
  return (
    <section className="py-20 bg-[#0d1117] border-t border-[#30363d]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#f0f6fc] mb-8 text-center">Tech Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techGroups.map((group, i) => (
            <div key={i} className="rounded-xl bg-[#161b22] border border-[#30363d] p-6 shadow flex flex-col">
              <div className="font-bold text-lg mb-2" style={{ color: group.color }}>{group.label}</div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="px-3 py-1 rounded-full text-xs font-mono bg-[#0d1117] border border-[#30363d] text-[#f0f6fc]">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
