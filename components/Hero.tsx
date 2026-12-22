import Image from "next/image";
import Link from "next/link";
import {
  FaArrowDown,
  FaCode,
  FaEnvelope,
  FaFileAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import GlassCard from "./GlassCard";

const stats = [
  { value: "8", label: "Code-Verified Repos", sub: "Java · Python · Next.js" },
  { value: "600+", label: "LeetCode Solved", sub: "1511 Rating · 100d Badge" },
  { value: "39", label: "Automated Tests", sub: "27 pytest · 11 JUnit · 1 Mockito" },
  { value: "8.20", label: "B.Tech IT CGPA", sub: "NIET · Class of 2027" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-32 md:pt-36 pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left column */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-200">
              Backend & Distributed Systems Engineer
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[1.03] text-glass-gradient">
              Rudransh Chandel
            </h1>
            <p className="text-lg md:text-xl font-light text-slate-300 leading-relaxed max-w-2xl">
              Engineering{" "}
              <span className="font-medium text-white">
                reliable, concurrency-safe backends
              </span>{" "}
              across{" "}
              <span className="text-emerald-300 font-medium">
                Java / Spring Boot
              </span>
              ,{" "}
              <span className="text-sky-300 font-medium">
                Python / FastAPI
              </span>
              , Apache Kafka, PostgreSQL, and Redis — paired with clean,
              modern interfaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-slate-400">
            <span className="inline-flex items-center gap-2">
              <FaMapMarkerAlt className="text-emerald-400" /> Greater Noida, India
            </span>
            <span className="inline-flex items-center gap-2">
              <FaPhoneAlt className="text-emerald-400" /> +91-9580472494
            </span>
            <span className="inline-flex items-center gap-2">
              <FaCode className="text-sky-400" /> IEEE ICIPTM-2026 Presenter
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="btn-shimmer inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition-all"
            >
              Explore Projects
              <FaArrowDown size={12} />
            </a>
            <a
              href="/certificates/Rudransh_Chandel_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-md hover:border-emerald-400/40 hover:bg-white/[0.1] transition-all"
            >
              <FaFileAlt size={13} className="text-emerald-300" />
              View Resume
            </a>
          </div>

          {/* Social row */}
          <div className="flex items-center gap-3 pt-2">
            {[
              {
                href: "https://github.com/RudranshChandell",
                label: "GitHub",
                icon: <FaGithub size={17} />,
              },
              {
                href: "https://www.linkedin.com/in/rudransh-chandel/",
                label: "LinkedIn",
                icon: <FaLinkedin size={17} />,
              },
              {
                href: "https://leetcode.com/u/RudranshChandel/",
                label: "LeetCode",
                icon: <FaCode size={16} />,
              },
              {
                href: "mailto:rudransh.anshusingh@gmail.com",
                label: "Email",
                icon: <FaEnvelope size={16} />,
              },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={item.label}
                title={item.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 backdrop-blur-md hover:border-emerald-400/40 hover:bg-emerald-500/12 hover:text-emerald-200 hover:-translate-y-0.5 transition-all"
              >
                {item.icon}
              </Link>
            ))}
          </div>
        </div>

        {/* Right column: High-graphic frosted portrait showcase */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]">
            {/* Outer rotating dashed technical ring */}
            <svg
              viewBox="0 0 360 360"
              className="animate-spin-slow absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] pointer-events-none opacity-45"
              aria-hidden="true"
            >
              <circle
                cx="180"
                cy="180"
                r="172"
                fill="none"
                stroke="url(#heroRingGrad)"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
              <defs>
                <linearGradient id="heroRingGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#34d399" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Ambient glow halo */}
            <div
              className="absolute -inset-3 rounded-[2rem] opacity-55 blur-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(16,185,129,0.35), rgba(56,189,248,0.28))",
              }}
            />

            {/* Portrait glass frame */}
            <div className="relative h-full w-full rounded-[1.75rem] border border-white/15 bg-slate-900/60 p-2 backdrop-blur-xl shadow-2xl shadow-black/70">
              <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-white/10">
                <Image
                  src="/PF.jpeg"
                  alt="Rudransh Chandel"
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(5,8,15,0.58) 0%, transparent 45%)",
                  }}
                />
              </div>
            </div>

            {/* Floating glass telemetry chips */}
            <div className="animate-float-slow glass-pill absolute -left-6 top-8 hidden sm:flex items-center gap-2 rounded-xl px-3.5 py-2 text-[11px] font-mono text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Spring Boot · Kafka
            </div>
            <div
              className="animate-float-slow glass-pill absolute -right-5 bottom-8 hidden sm:flex items-center gap-2 rounded-xl px-3.5 py-2 text-[11px] font-mono text-slate-200"
              style={{ animationDelay: "1.6s" }}
            >
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              FastAPI · Redis GEO
            </div>
          </div>
        </div>
      </div>

      {/* Frosted glass verified metrics strip */}
      <GlassCard className="mt-16 p-6 md:p-7">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x lg:divide-white/[0.08]">
          {stats.map((s) => (
            <div key={s.label} className="lg:px-6 first:lg:pl-2">
              <div className="text-3xl md:text-4xl font-bold tracking-tight text-emerald-cyan">
                {s.value}
              </div>
              <div className="mt-1 text-sm font-medium text-slate-100">
                {s.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
