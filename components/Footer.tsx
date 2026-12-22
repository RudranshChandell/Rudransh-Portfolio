import Link from "next/link";
import { FaCode, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import GlassCard from "./GlassCard";

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 pt-8 pb-16">
      <GlassCard className="p-8 md:p-10 text-center">
        <span className="section-kicker">Let&apos;s Connect</span>
        <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-white">
          Open to Backend & Full-Stack Engineering Roles
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400 leading-relaxed">
          Interested in Java/Spring Boot, Python/FastAPI, distributed systems, or
          security engineering roles for 2026–2027 graduates.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="mailto:rudransh.anshusingh@gmail.com"
            className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-110 transition-all"
          >
            <FaEnvelope size={14} />
            rudransh.anshusingh@gmail.com
          </a>
          <Link
            href="https://www.linkedin.com/in/rudransh-chandel/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-emerald-400/40 transition-all"
          >
            <FaLinkedin size={15} />
            LinkedIn
          </Link>
          <Link
            href="https://github.com/RudranshChandell"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-emerald-400/40 transition-all"
          >
            <FaGithub size={15} />
            GitHub
          </Link>
          <Link
            href="https://leetcode.com/u/RudranshChandel/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-emerald-400/40 transition-all"
          >
            <FaCode size={14} />
            LeetCode
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-500">
          <span>
            Built with <span className="text-emerald-300">Next.js 16</span> &{" "}
            <span className="text-sky-300">Tailwind CSS 4</span>
          </span>
          <span>
            &copy; {new Date().getFullYear()} Rudransh Chandel. All rights reserved.
          </span>
        </div>
      </GlassCard>
    </footer>
  );
}
