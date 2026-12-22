import {
  FaBrain,
  FaCode,
  FaDatabase,
  FaLayerGroup,
  FaServer,
  FaTools,
} from "react-icons/fa";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Languages",
    icon: <FaCode className="text-emerald-300" size={15} />,
    accent: "from-emerald-400/20 to-transparent",
    items: ["Java 17 / 21", "Python 3.12", "TypeScript", "JavaScript", "SQL", "Lua (Redis)"],
  },
  {
    title: "Backend & Concurrency",
    icon: <FaServer className="text-sky-300" size={15} />,
    accent: "from-sky-400/20 to-transparent",
    items: [
      "Spring Boot 3.x / 4.x",
      "FastAPI & SQLAlchemy 2.0",
      "Spring Security (JWT, RBAC)",
      "WebSocket (STOMP / SockJS)",
      "Server-Sent Events (SSE)",
      "HMAC Webhooks & Rate Limiting",
    ],
  },
  {
    title: "Streaming & Data",
    icon: <FaDatabase className="text-teal-300" size={15} />,
    accent: "from-teal-400/20 to-transparent",
    items: [
      "Apache Kafka (KRaft 3.8)",
      "PostgreSQL 16 + Alembic",
      "Redis 7 (GEO, ZSET, Lua, Pub/Sub)",
      "Redis Stack HNSW Vector",
      "MySQL 8 & H2",
      "Firebase Firestore",
    ],
  },
  {
    title: "Applied AI Tooling",
    icon: <FaBrain className="text-indigo-300" size={15} />,
    accent: "from-indigo-400/20 to-transparent",
    items: [
      "Ollama (llama3)",
      "nomic-embed-text (768D)",
      "KNN Semantic Retrieval",
      "Tool-Calling LLM Concierge",
      "Deterministic Fallback Design",
      "Prompt & Guardrail Framing",
    ],
  },
  {
    title: "Frontend Stack",
    icon: <FaLayerGroup className="text-cyan-300" size={15} />,
    accent: "from-cyan-400/20 to-transparent",
    items: [
      "Next.js 15 / 16 (App Router)",
      "React 18 / 19 & Vite",
      "Tailwind CSS 3 / 4",
      "Leaflet & Recharts",
      "i18next (EN / HI)",
      "Zod & React Hook Form",
    ],
  },
  {
    title: "DevOps, CI/CD & Testing",
    icon: <FaTools className="text-amber-300" size={15} />,
    accent: "from-amber-400/20 to-transparent",
    items: [
      "Docker & Multi-Stage Builds",
      "Docker Compose Healthchecks",
      "GitHub Actions CI/CD",
      "pytest / pytest-asyncio (27)",
      "JUnit 5 & Mockito (12)",
      "Render, Fly.io & Vercel",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-20">
      <Reveal>
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="section-kicker">01 // Capabilities</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white">
              Technical Architecture Stack
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400 leading-relaxed">
            Every skill below is directly backed by source code inside my
            repositories, automated tests, or verified certifications.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.title} delayMs={idx * 60}>
            <GlassCard className="h-full p-6 hover:-translate-y-1">
              <div
                className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-to-br ${group.accent} blur-2xl`}
              />
              <div className="relative flex items-center gap-3 pb-4 mb-4 border-b border-white/[0.08]">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                  {group.icon}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-slate-100">
                  {group.title}
                </h3>
              </div>

              <div className="relative flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 text-xs font-mono text-slate-300 hover:border-emerald-400/35 hover:text-emerald-200 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
