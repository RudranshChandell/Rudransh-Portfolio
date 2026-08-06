import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

interface Project {
    title: string;
    tech: string[];
    description: string;
    achievements: string[];
    links?: { github?: string; demo?: string };
}

export default function Projects() {
    const projects: Project[] = [
        {
            title: "Radio-Base Nexus",
            tech: ["Spring Boot", "Next.js", "Docker"],
            description: "Satellite Intelligence Platform processing real-time telemetry.",
            achievements: [
                "Architected a decoupled system using Spring Boot 3.2 to process real-time N2YO telemetry, normalizing chaotic orbital data into structured DTOs.",
                "Engineered a Next.js Middleware Proxy to mask backend endpoints, solving CORS challenges and securing sensitive API keys.",
                "Established automated CI/CD pipelines using Docker multi-stage builds, reducing image size and ensuring zero-downtime deployments."
            ],
            links: { github: "https://github.com/RudranshChandell/Radio-Base", demo: "https://radio-base.vercel.app/" }
        },
        {
            title: "ChaosShield",
            tech: ["Spring Boot", "Apache Kafka", "Redis", "Ollama", "Docker"],
            description: "Autonomous self-healing security pipeline and threat detection system.",
            achievements: [
                "Engineered a real-time event-driven threat detection pipeline using Apache Kafka, monitoring web traffic and identifying attack patterns (like XSS/SQLi) in under 15ms.",
                "Implemented semantic threat search utilizing Redis Stack's KNN vector search (FT.SEARCH) and Llama/nomic-embed-text embeddings to map threat profiles in constant time.",
                "Developed an AI-powered auto-remediation service that dynamically generates Spring Security patch filters and applies hotfixes directly to disk in under 1.2 seconds of intrusion detection.",
                "Integrated GitHub API client to automatically create security patch Pull Requests and track code-level vulnerabilities dynamically."
            ],
            links: { github: "https://github.com/RudranshChandell/ChaosShield" }
        },
        {
            title: "Kaarigar Marketplace",
            tech: ["React 19", "Spring Boot", "MySQL", "WebSockets", "Leaflet", "Tailwind CSS"],
            description: "Full-stack service provider marketplace bridging local clients and verified artisans.",
            achievements: [
                "Architected a bi-directional messaging network using WebSockets (STOMP over SockJS) to support real-time chat between customers and service providers.",
                "Designed interactive geographical service matching using Leaflet Maps API and Marker Clustering to display verified local service listings dynamically.",
                "Constructed a secure KYC document verification workflow for admin portal onboarding, combined with analytical charts (Recharts) to track platform metrics.",
                "Integrated browser-native voice search using React Speech Recognition and a PDF invoice generator using jsPDF to maximize user accessibility."
            ],
            links: { github: "https://github.com/RudranshChandell/Kaarigar" }
        },
        {
            title: "High Performance API Gateway",
            tech: ["Java 17", "Native APIs"],
            description: "Zero-dependency API Gateway for Layer 7 traffic control.",
            achievements: [
                "Architected a zero-dependency API Gateway using native Java 17 APIs, implementing a Token Bucket algorithm for traffic control.",
                "Mitigated thread exhaustion in a synchronous blocking I/O model by implementing a Cache-Aside pattern, serving read-heavy requests in O(1) time.",
                "Designed IP-based request sharding using ConcurrentHashMap to isolate abusive traffic and maintain system stability during spikes."
            ],
            links: { github: "https://github.com/RudranshChandell/Api-Gateway" }
        },
        {
            title: "Public Transport Tracking Platform",
            tech: ["Next.js", "Firebase", "Mapbox"],
            description: "Real-time transport tracking system optimized for cost efficiency.",
            achievements: [
                "Developed a Split-Collection Architecture to decouple high-frequency GPS updates (1Hz) from static route metadata, reducing Firestore read costs by 95%.",
                "Engineered a Distributed GPS Mesh failover system to triangulate vehicle locations via crowdsourced user telemetry.",
                "Optimized client-side performance by offloading route geometry calculations to the browser, ensuring flat server CPU usage."
            ],
            links: { github: "https://github.com/Shivamy45/Public-Transport" }
        },
        {
            title: "Waste2Plate",
            tech: ["Next.js", "Firebase", "Google Maps API"],
            description: "Food redistribution platform with atomic consistency.",
            achievements: [
                "Implemented Atomic Firestore Transactions to eliminate race conditions in food-claim logic, ensuring strict data consistency.",
                "Optimized Google Maps API overhead by 90% through the implementation of Haversine linear filtering for initial feed rendering.",
                "Engineered role-based authentication and automated background cleanup services for expired listings using Firebase Cloud Functions."
            ],
            links: { github: "https://github.com/RudranshChandell/Waste2Plate", demo: "https://waste2-plate-b8jr.vercel.app/" }
        }
    ];

    return (
        <section id="projects" className="py-24 px-6 md:px-20 max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-4 mb-12">
                <span className="text-xl font-mono text-[var(--accent)] font-bold">03.</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">Select Projects</h2>
                <div className="h-[1px] bg-slate-200 flex-grow ml-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[var(--accent)] hover:shadow-xl hover:shadow-slate-200 transition-all duration-300 group hover:-translate-y-1">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-2xl font-bold text-slate-800 group-hover:text-[var(--accent)] transition-colors">{project.title}</h3>
                            <div className="flex gap-3 text-slate-400">
                                {project.links?.github && (
                                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">
                                        <FaGithub size={20} />
                                    </a>
                                )}
                                {project.links?.demo && (
                                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">
                                        <FaExternalLinkAlt size={18} />
                                    </a>
                                )}
                            </div>
                        </div>

                        <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                            {project.description}
                        </p>

                        <div className="bg-slate-50 p-5 rounded border-l-4 border-[var(--accent)] mb-6">
                            <ul className="list-disc list-outside ml-4 space-y-2">
                                {project.achievements.map((achievement, i) => (
                                    <li key={i} className="text-slate-700 text-sm leading-relaxed">
                                        {achievement}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tech.map(t => (
                                <span key={t} className="text-xs font-mono text-[var(--accent)] bg-emerald-50 border border-emerald-100 px-2 py-1 rounded font-medium">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
