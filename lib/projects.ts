export type ProjectCategory =
  | "All"
  | "Featured"
  | "Backend / Java"
  | "Python / Distributed"
  | "Full-Stack"
  | "Security / AI";

export type ProjectGraphicId =
  | "tomato-live"
  | "surfacewatch"
  | "chaosshield"
  | "kaarigar"
  | "radio-base"
  | "waste2plate"
  | "target-app"
  | "api-gateway";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: ProjectGraphicId;
  title: string;
  subtitle: string;
  tagline: string;
  priority: "Flagship" | "High" | "Medium" | "Architecture Study";
  categories: ProjectCategory[];
  featured?: boolean;
  note?: string;
  tech: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  architecture: string[];
  github: string;
  demo?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "tomato-live",
    title: "Tomato-Live",
    subtitle: "Async Dispatch & Live Tracking Backend",
    tagline:
      "Concurrency-safe order dispatch platform with database-enforced invariants, zero-DB-write Redis GEO telemetry, HMAC webhooks, SSE tracking, and a grounded AI concierge.",
    priority: "Flagship",
    categories: ["Featured", "Python / Distributed", "Full-Stack"],
    featured: true,
    tech: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL 16",
      "SQLAlchemy 2.0",
      "Alembic",
      "Redis 7 GEO/Lua",
      "SSE",
      "React 18",
      "Docker",
    ],
    metrics: [
      { label: "Automated Tests", value: "27/27" },
      { label: "50-Parallel Race", value: "1×200 / 49×409" },
      { label: "Simulator Run", value: "200/200" },
      { label: "SQL Violations", value: "0" },
    ],
    highlights: [
      "Guarantees zero double-assignment at the PostgreSQL layer via partial unique indexes, CHECK constraints, FOR UPDATE SKIP LOCKED, and single-transaction atomic offer claims.",
      "Ingests rider GPS telemetry in a single Redis pipeline (GEOADD, ZSET, Hash, Pub/Sub) with zero PostgreSQL writes per ping and fans out dynamic Haversine + road-factor ETAs over SSE.",
      "Secures payments and API edges with raw-body constant-time HMAC-SHA256 webhook verification (replay window + ON CONFLICT deduplication) and fail-open Redis Lua sliding-window rate limiting.",
      "Includes tiered GEOSEARCH dispatch with compatible-heading route batching (≤ 1.5 km, ≤ 45°), a 4-tool grounded AI support concierge with 5s fallback, and non-root Docker + Render/Fly.io configs.",
    ],
    architecture: [
      "FastAPI + asyncpg",
      "Redis GEO & Lua ZSET",
      "Pub/Sub → SSE Stream",
      "HMAC-SHA256 Webhook",
    ],
    github: "https://github.com/RudranshChandell/Tomato-Live",
    demo: "https://tomato-live-pi.vercel.app/",
  },
  {
    id: "surfacewatch",
    title: "SurfaceWatch",
    subtitle: "Attack Surface & Supply-Chain Intelligence",
    tagline:
      "Authorized, passive-first EASM platform pairing fail-closed allowlist guards, Kafka KRaft drift streaming, deterministic risk scoring, and a pluggable AI applicability judge.",
    priority: "Flagship",
    categories: ["Featured", "Backend / Java", "Security / AI", "Full-Stack"],
    featured: true,
    note: "Built for AUreka — AU Small Finance Bank Hackathon",
    tech: [
      "Java 17",
      "Spring Boot 3.4",
      "PostgreSQL 16",
      "Apache Kafka 3.8",
      "Redis 7",
      "Next.js 15",
      "TypeScript",
      "JUnit 5",
      "Docker",
    ],
    metrics: [
      { label: "JPA Entities", value: "8" },
      { label: "REST Controllers", value: "14" },
      { label: "JUnit Tests", value: "11" },
      { label: "Kafka Mode", value: "KRaft 3.8" },
    ],
    highlights: [
      "Enforces authorized-only discovery via a fail-closed ScopeGuardService matching exact domains, dot-bounded subdomains, and bitwise IPv4 CIDRs before returning HTTP 403 and logging immutable audits.",
      "Separates deterministic 0–100 risk scoring (CVSS, EPSS, CISA KEV, shadow assets, leaked APIs, vendor risk) from AI judgment (APPLICABLE vs. LIKELY_FALSE_POSITIVE) so AI never mutates numeric scores.",
      "Streams discovery and drift events over Apache Kafka 3.8 KRaft into PostgreSQL ScanEvent timelines and Redis 7 live counters with graceful fallback when cache is unavailable.",
      "Ships with a 6-tab Next.js 15 SOC console featuring a zero-dependency interactive SVG attack graph, human-in-the-loop ticket approval, and a multi-stage non-root Alpine Dockerfile.",
    ],
    architecture: [
      "ScopeGuard (403 Fail-Closed)",
      "Kafka KRaft Drift Bus",
      "Deterministic Risk Engine",
      "Interactive SVG Graph",
    ],
    github: "https://github.com/RudranshChandell/surfacewatch",
    demo: "https://frontend-seven-mauve-67.vercel.app/",
  },
  {
    id: "chaosshield",
    title: "ChaosShield",
    subtitle: "Event-Driven AI Threat Engine",
    tagline:
      "Streaming threat-evaluation engine using Apache Kafka consumers, 768D Ollama embeddings, Redis Stack HNSW vector search, and local Llama3 fix-snippet generation.",
    priority: "High",
    categories: ["Backend / Java", "Security / AI"],
    tech: [
      "Java 21",
      "Spring Boot 4.1",
      "Apache Kafka",
      "Redis Stack HNSW",
      "Ollama (llama3)",
      "nomic-embed-text",
      "Docker Compose",
    ],
    metrics: [
      { label: "Vector Dims", value: "768D" },
      { label: "Index Metric", value: "COSINE" },
      { label: "Block Cutoff", value: "≤ 0.38" },
      { label: "Kafka Topics", value: "2 Consumers" },
    ],
    highlights: [
      "Indexes security threat vectors in a 768-dimensional Redis Stack HNSW cosine-distance index using little-endian FLOAT32 buffers and low-level Lettuce FT.SEARCH KNN dispatch.",
      "Intercepts incoming requests via a servlet OncePerRequestFilter, blocking payloads matching known vectors (score ≤ 0.38) with HTTP 403 and flagging borderline traits (≤ 0.50) for audit.",
      "Consumes streaming events from security-logs and k8s-security-events Kafka topics to evaluate anomalies and query top-3 nearest historical attack signatures.",
      "Prompts local Ollama (llama3) to draft Spring Security filter snippets on blocked threats, bundled with Kafka, Kafka UI, and Redis Stack in Docker Compose.",
    ],
    architecture: [
      "OncePerRequestFilter",
      "Ollama 768D Embed",
      "Redis HNSW KNN",
      "Kafka + Llama3 Patch",
    ],
    github: "https://github.com/RudranshChandell/ChaosShield",
  },
  {
    id: "kaarigar",
    title: "Kaarigar",
    subtitle: "Full-Stack Service Provider Marketplace",
    tagline:
      "Two-sided local services marketplace with stateless JWT + RBAC, authenticated STOMP WebSocket chat, scheduled booking automation, provider verification, and EN/HI localization.",
    priority: "High",
    categories: ["Backend / Java", "Full-Stack"],
    note: "Team project — backend, JWT security & architecture by Rudransh; frontend by teammate Sanchit Jakhetia",
    tech: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Security (JWT)",
      "JPA / MySQL 8",
      "STOMP WebSocket",
      "React 19",
      "Recharts / Leaflet",
      "i18next",
      "Docker",
    ],
    metrics: [
      { label: "JPA Entities", value: "9" },
      { label: "Controllers", value: "10" },
      { label: "Services", value: "11" },
      { label: "Locales", value: "EN / HI" },
    ],
    highlights: [
      "Modeled 9 JPA entities on MySQL across 10 REST controllers and 11 services, secured with stateless JWT authentication, BCrypt password hashing, and @PreAuthorize RBAC (Customer, Provider, Admin).",
      "Built real-time customer-to-provider chat over STOMP WebSockets with SockJS fallback and a JWT ChannelInterceptor authenticating socket CONNECT frames.",
      "Designed a 4-state booking lifecycle (PENDING, CONFIRMED, COMPLETED, CANCELLED) with dual-party verification and a @Scheduled 60s job auto-cancelling expired pending slots.",
      "Added provider document verification upload/approval flows, admin Recharts analytics with jsPDF export, Leaflet marker clustering, and English/Hindi i18next localization.",
    ],
    architecture: [
      "JWT + @PreAuthorize",
      "STOMP / SockJS Chat",
      "@Scheduled Lifecycle",
      "MySQL 8 + React 19",
    ],
    github: "https://github.com/RudranshChandell/Kaarigar",
  },
  {
    id: "radio-base",
    title: "Radio-Base Nexus",
    subtitle: "Live Satellite Pass Tracker",
    tagline:
      "Live-deployed full-stack satellite tracker proxying the N2YO REST API via a Dockerized Spring Boot backend to compute upcoming passes and live Next.js countdowns.",
    priority: "Medium",
    categories: ["Backend / Java", "Full-Stack"],
    tech: [
      "Java 17",
      "Spring Boot 3.2",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Docker",
      "Render / Vercel",
    ],
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Category", value: "AMSAT 18" },
      { label: "Container", value: "Multi-Stage" },
      { label: "Deploy", value: "Render+Vercel" },
    ],
    highlights: [
      "Built a stateless Spring Boot 3.2 REST backend integrating the N2YO API with Jakarta Validation and Actuator health checks to enrich overhead amateur-radio satellites with pass countdowns.",
      "Proxied third-party calls server-side and via Next.js 16 rewrites to keep credentials off the browser and eliminate CORS friction.",
      "Packaged the backend with a multi-stage Temurin 17 Dockerfile deployed on Render, paired with a responsive React 19 / TypeScript dashboard on Vercel featuring retry-capable fallback states.",
    ],
    architecture: [
      "Next.js 16 Rewrites",
      "Spring Boot Proxy",
      "N2YO Orbital API",
      "Multi-Stage Docker",
    ],
    github: "https://github.com/RudranshChandell/Radio-Base",
    demo: "https://radio-base-rouge.vercel.app/",
  },
  {
    id: "waste2plate",
    title: "Waste2Plate",
    subtitle: "Serverless Food Redistribution App",
    tagline:
      "Hackathon full-stack app connecting surplus-food donors with nearby communities using Next.js 15, Firestore, scheduled Cloud Functions, and distance lookup.",
    priority: "Medium",
    categories: ["Full-Stack"],
    tech: [
      "Next.js 15",
      "React 19",
      "Firebase Firestore",
      "Cloud Functions",
      "Descope Auth",
      "Zod / RHF",
      "Google Maps API",
      "Vercel",
    ],
    metrics: [
      { label: "Status", value: "Live" },
      { label: "Scheduler", value: "10 min" },
      { label: "Validation", value: "Zod + RHF" },
      { label: "Database", value: "Firestore" },
    ],
    highlights: [
      "Implemented validated surplus-food alert publishing with Zod, React Hook Form, browser geolocation capture, and Firestore real-time document storage.",
      "Added a server-side Next.js API route proxying Google Maps Distance Matrix lookups via environment-scoped credentials.",
      "Configured a scheduled Firebase Cloud Function (Pub/Sub every 10 minutes) for batched alert status updates alongside Descope passwordless auth SDK integration.",
    ],
    architecture: [
      "Next.js 15 App Router",
      "Firestore NoSQL",
      "Pub/Sub Cloud Cron",
      "Maps Distance Proxy",
    ],
    github: "https://github.com/RudranshChandell/Waste2Plate",
    demo: "https://waste2-plate-b8jr.vercel.app/",
  },
  {
    id: "target-app",
    title: "Target-vulnerable-app",
    subtitle: "Companion Kafka Service & CI/CD Auto-Merge",
    tagline:
      "Companion Spring Boot 4.1 target service for ChaosShield streaming sanitized search telemetry to Kafka with automated JUnit 5/Mockito verification and PR auto-merging.",
    priority: "Medium",
    categories: ["Backend / Java", "Security / AI"],
    tech: [
      "Java 21",
      "Spring Boot 4.1",
      "Spring Kafka",
      "JUnit 5",
      "Mockito",
      "GitHub Actions",
      "gh CLI",
    ],
    metrics: [
      { label: "CI Runtime", value: "JDK 22" },
      { label: "Topic", value: "traffic-logs" },
      { label: "Commits", value: "20" },
      { label: "PR Flow", value: "Auto-Merge" },
    ],
    highlights: [
      "Publishes sanitized HTTP search queries from GET /api/v1/users/search to the traffic-logs Kafka topic for downstream security analysis.",
      "Implements JUnit 5 + Mockito unit testing (VulnerableUserControllerTest) verifying SQL keyword stripping with mocked KafkaTemplate boundaries.",
      "Automates pull-request verification via GitHub Actions (.github/workflows/test-and-verify.yml), running mvn test on JDK 22 Corretto and auto-merging verified security patches via gh CLI.",
    ],
    architecture: [
      "REST Search Endpoint",
      "Kafka Producer",
      "GitHub Actions Test",
      "Auto-Merge Bot PRs",
    ],
    github: "https://github.com/RudranshChandell/Target-vulnerable-app",
  },
  {
    id: "api-gateway",
    title: "API Gateway (Fortress Pattern)",
    subtitle: "AWS VPC Architecture Design Study",
    tagline:
      "Conceptual network-isolation blueprint separating a public-subnet gateway from a private-subnet monolith, accompanied by a lightweight JDK HttpServer prototype.",
    priority: "Architecture Study",
    categories: ["Backend / Java"],
    note: "Early design prototype — public/private subnet VPC architecture documented in README (active rebuild planned)",
    tech: ["Java 17", "JDK HttpServer", "ExecutorService", "Maven", "AWS VPC Design"],
    metrics: [
      { label: "Thread Pool", value: "10 Fixed" },
      { label: "Gateway Port", value: "8080" },
      { label: "Backend Port", value: "9001" },
      { label: "Scope", value: "Design Study" },
    ],
    highlights: [
      "Documented the Fortress Pattern isolating a monolithic backend inside a private AWS VPC subnet accessible exclusively from a public-subnet gateway security group.",
      "Prototyped minimal JDK com.sun.net.httpserver gateway and mock backend services using ExecutorService and try-with-resources stream handling.",
    ],
    architecture: [
      "Internet → Public GW",
      "SG-to-SG Ingress",
      "Private Subnet App",
      "JDK HttpServer",
    ],
    github: "https://github.com/RudranshChandell/Api-Gateway",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Featured",
  "Backend / Java",
  "Python / Distributed",
  "Full-Stack",
  "Security / AI",
];
