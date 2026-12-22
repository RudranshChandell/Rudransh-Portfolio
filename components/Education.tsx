import Link from "next/link";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
} from "react-icons/fa";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";

const certifications = [
  {
    name: "Data Streaming Engineer Foundations",
    issuer: "Confluent",
    meta: "Jul 2026 – Jul 2028 · Cert. 190194030",
    href: "/certificates/Kafka_Certificate_Confluent.pdf",
  },
  {
    name: "NCET Plus: SDE (Java) — NIET Industry Program",
    issuer: "NCET Plus / MyAnatomy",
    meta: "Aug 2026 · Grade A+ (77.05%) · ID 1e823c2e…",
    href: "/certificates/NCET_Certificate.pdf",
  },
  {
    name: "Software Engineering Job Simulation",
    issuer: "J.P. Morgan Chase & Co. (Forage)",
    meta: "Nov 2025 · Kafka, H2, REST APIs",
  },
  {
    name: "Data Structures & Algorithms using Java",
    issuer: "NPTEL (IIT Kharagpur)",
    meta: "Jul – Oct 2024 · 12-week course",
  },
  {
    name: "Java Developer Roadmap (Java, OOP, Spring Boot)",
    issuer: "ProPeers",
    meta: "Certificate of Appreciation",
  },
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy (Dr. Angela Yu)",
    meta: "Jun 2025 · 61.5 hrs",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-20"
    >
      <Reveal>
        <div className="mb-12">
          <span className="section-kicker">04 // Foundation</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white">
            Education & Certifications
          </h2>
        </div>
      </Reveal>

      <div className="space-y-6">
        <Reveal>
          <GlassCard className="p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/12 text-emerald-300">
                <FaGraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  B.Tech in Information Technology
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-300">
                  Noida Institute of Engineering and Technology (NIET), Greater Noida
                </p>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed max-w-2xl">
                  Coursework: Data Structures & Algorithms, OOP, DBMS, Operating
                  Systems, Computer Networks, System Design Fundamentals.
                </p>
              </div>
            </div>

            <div className="flex md:flex-col items-center md:items-end gap-3 md:gap-1.5 shrink-0">
              <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/12 px-4 py-2 font-mono text-sm font-bold text-emerald-200">
                CGPA 8.20 / 10
              </span>
              <span className="font-mono text-xs text-slate-400">
                Expected 2027
              </span>
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.name} delayMs={idx * 45}>
              <GlassCard className="flex h-full flex-col p-5 hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <FaCertificate className="text-sky-300" size={16} />
                  {cert.href && (
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-200 hover:bg-emerald-500/20 transition-colors"
                    >
                      PDF
                      <FaExternalLinkAlt size={8} />
                    </a>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-white leading-snug">
                  {cert.name}
                </h4>
                <p className="mt-1.5 text-xs font-medium text-emerald-300/90">
                  {cert.issuer}
                </p>
                <p className="mt-auto pt-3 font-mono text-[11px] text-slate-400">
                  {cert.meta}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <Link
            href="https://github.com/RudranshChandell/LeetCode-Solution"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <GlassCard className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300">
                  Competitive Programming Archive
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">
                  600+ LeetCode Solutions Repository
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Rating 1511 · 100 Days Badge 2026 — organized solutions in Java
                  and core algorithmic patterns.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-slate-100 shrink-0">
                <FaGithub size={15} />
                Open Repository
              </span>
            </GlassCard>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
