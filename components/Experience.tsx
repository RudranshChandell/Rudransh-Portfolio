import Link from "next/link";
import {
  FaBriefcase,
  FaExternalLinkAlt,
  FaFlask,
  FaTrophy,
} from "react-icons/fa";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";

const experiences = [
  {
    org: "J.P. Morgan Chase & Co. (Forage)",
    role: "Software Engineering Job Simulation",
    period: "Oct – Nov 2025",
    badge: "Verified Cert",
    bullets: [
      "Set up a Spring-based backend project integrating Apache Kafka message streaming.",
      "Persisted application data in an H2 database and exposed/consumed records via REST API controllers.",
    ],
  },
  {
    org: "CodSoft",
    role: "Java Programming Virtual Internship",
    period: "Jul – Aug 2024 · 4 wks",
    badge: "ID: 29c2c50",
    bullets: [
      "Completed a 4-week Java programming virtual internship focused on core OOP design and modular Java utilities.",
    ],
  },
];

const achievements = [
  {
    tag: "RUNNER-UP",
    tagStyle: "border-amber-400/35 bg-amber-500/15 text-amber-200",
    title: "Boardroom Battles: Analytics in Sandbox Economy",
    meta: "CHRIST (Deemed to be University), Pune Lavasa · Feb 2026",
    desc: "Placed Runner-Up applying quantitative analytics to simulated economic scenarios.",
  },
  {
    tag: "BADGE 2026",
    tagStyle: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
    title: "LeetCode 100 Days Badge 2026",
    meta: "Rating 1511 · 600+ Problems Solved",
    desc: "Consistent algorithmic problem solving across arrays, trees, graphs, and dynamic programming.",
  },
  {
    tag: "PARTICIPANT",
    tagStyle: "border-sky-400/35 bg-sky-500/15 text-sky-200",
    title: "Code-A-Thon 2.0",
    meta: "NIET, Greater Noida · Mar 2025",
    desc: "Competed in timed algorithmic problem solving and engineering implementation challenges.",
  },
  {
    tag: "HACKATHON",
    tagStyle: "border-indigo-400/35 bg-indigo-500/15 text-indigo-200",
    title: "AUreka — AU Small Finance Bank Hackathon",
    meta: "Theme 4: Attack Surface & Supply-Chain Intelligence",
    desc: "Built SurfaceWatch combining fail-closed allowlist guards, Kafka KRaft streaming, deterministic scoring, and an interactive SVG attack graph.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-20"
    >
      <Reveal>
        <div className="mb-12">
          <span className="section-kicker">03 // Credentials</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white">
            Research, Experience & Recognition
          </h2>
        </div>
      </Reveal>

      {/* Featured Research Publication */}
      <Reveal>
        <GlassCard className="mb-8 p-7 md:p-8 border-emerald-400/20">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, #10b981 0%, #38bdf8 55%, transparent 75%)",
            }}
          />
          <div className="relative flex flex-wrap items-center gap-2.5 text-xs font-mono text-emerald-300 mb-3">
            <FaFlask size={13} />
            <span className="uppercase tracking-[0.16em]">
              Research Presentation
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">IEEE ICIPTM-2026 / JSTEA</span>
          </div>

          <h3 className="relative text-xl md:text-2xl font-bold text-white leading-snug max-w-4xl">
            AI-Enabled Visual Analytics for Queer Representation of Transgender
            Rights and Equality in Digitization Era
          </h3>

          <p className="relative mt-3 text-sm text-slate-300 leading-relaxed max-w-3xl">
            Presented at ICIPTM-2026 and published in the JSTEA journal,
            examining how AI and visual analytics can support inclusive
            representation and digital equality policies.
          </p>

          <div className="relative mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {["AI & Visual Analytics", "ICIPTM-2026", "JSTEA Journal"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-200"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <Link
              href="https://jstea.in/articles/JSTEA-2604444"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 hover:text-white transition-all"
            >
              Read Publication
              <FaExternalLinkAlt size={11} />
            </Link>
          </div>
        </GlassCard>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Virtual Internships & Simulations */}
        <Reveal delayMs={60}>
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-[0.16em] text-slate-300 px-1">
              <FaBriefcase className="text-emerald-400" size={14} />
              <span>Simulations & Virtual Internships</span>
            </div>

            {experiences.map((exp) => (
              <GlassCard key={exp.org} className="p-6 hover:-translate-y-0.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{exp.org}</h3>
                    <p className="text-sm text-emerald-300 font-medium mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="block font-mono text-[11px] text-slate-400">
                      {exp.period}
                    </span>
                    <span className="mt-1 inline-block rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {exp.badge}
                    </span>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300 leading-relaxed">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}

            <GlassCard className="p-5 border-white/[0.07]">
              <p className="text-xs font-mono text-slate-400 leading-relaxed">
                <span className="text-emerald-300 font-semibold">Note:</span>{" "}
                Completed structured Java SDE industry training through the NIET
                NCET Industry Program (MyAnatomy, Grade A+, 77.05%) — listed
                under{" "}
                <a
                  href="#education"
                  className="text-emerald-300 hover:underline"
                >
                  Certifications & Training
                </a>
                .
              </p>
            </GlassCard>
          </div>
        </Reveal>

        {/* Achievements */}
        <Reveal delayMs={120}>
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-mono uppercase tracking-[0.16em] text-slate-300 px-1">
              <FaTrophy className="text-amber-400" size={14} />
              <span>Competitions & Milestones</span>
            </div>

            <GlassCard className="p-6 divide-y divide-white/[0.07]">
              {achievements.map((a) => (
                <div
                  key={a.title}
                  className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5"
                >
                  <span
                    className={`mt-0.5 shrink-0 rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold tracking-wider ${a.tagStyle}`}
                  >
                    {a.tag}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {a.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {a.meta}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                      {a.desc}
                    </p>
                  </div>
                </div>
              ))}
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
