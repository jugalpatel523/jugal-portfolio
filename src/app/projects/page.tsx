const projects = [
  /*{
    title: "Enterprise Data Warehouse Modernization",
    desc: "Built ETL pipelines, dimension/fact modeling, and automated data sync workflows using AWS services and SQL performance tuning.",
    tags: ["AWS", "SQL", "ETL", "Data Modeling"],
  },
  {
    title: "MCP-Style AI Connector Server",
    desc: "Designed a tool-like API service with schema validation, async execution, retries/timeouts, and caching for reliable integrations.",
    tags: ["Python", "FastAPI", "OAuth", "Redis"],
  },*/
  {
    title: "AI Agent Platform (Tool Orchestration & Memory) ",
    desc: ["Designed and developed an AI agent backend platform capable of interpreting natural-language goals, executing multi-step reasoning, and dynamically invoking tools through a modular tool registry architecture." ,"Built agent orchestration workflows supporting structured tool calling, execution tracking, and persistent memory using PostgreSQL and Redis, enabling reproducible and observable AI task execution." ,"Integrated locally hosted LLMs using Ollama to enable private, low-latency inference without external AI dependencies, aligning with enterprise AI deployment requirements." ,"Developed scalable asynchronous APIs using FastAPI and containerized the system with Docker Compose, enabling reliable execution of AI-driven workflows and extensible backend system design."],
    tags: ["Python", "FastAPI", "Ollama (Local LLM)", "PostgreSQL", "Redis", "Docker", "Pydantic"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <p className="mt-4 max-w-3xl text-gray-300">
          A few projects that highlight my work across backend systems, data,
          cloud, and web development.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 hover:border-white/20"
            >
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <ul className="mt-4 space-y-2 text-gray-300">
                {p.desc.map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-white/60" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-black px-3 py-1 text-xs text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
