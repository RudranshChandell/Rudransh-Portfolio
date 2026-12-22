"use client";

import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaLayerGroup,
  FaTimes,
} from "react-icons/fa";
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from "@/lib/projects";
import GlassCard from "./GlassCard";
import ProjectGraphic from "./ProjectGraphic";
import Reveal from "./Reveal";

const priorityBadge: Record<ProjectItem["priority"], string> = {
  Flagship:
    "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  High: "border-sky-400/35 bg-sky-500/15 text-sky-200",
  Medium: "border-white/15 bg-white/[0.07] text-slate-300",
  "Architecture Study":
    "border-amber-400/35 bg-amber-500/12 text-amber-200",
};

export default function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const filtered =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(category));

  const featuredItems =
    category === "All" ? filtered.filter((p) => p.featured) : [];
  const regularItems =
    category === "All" ? filtered.filter((p) => !p.featured) : filtered;

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 py-20"
    >
      <Reveal>
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="section-kicker">02 // Portfolio</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-white">
              Engineering Showcase
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 leading-relaxed">
              8 repositories verified directly from source code — spanning
              distributed systems, Kafka security pipelines, full-stack
              marketplaces, and CI/CD automation.
            </p>
          </div>

          {/* Glass filter pill strip */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.09] bg-slate-950/50 p-1.5 backdrop-blur-xl">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(cat)).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] border border-transparent"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 font-mono text-[10px] opacity-65">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Flagship spotlight row (when showing All) */}
      {featuredItems.length > 0 && (
        <div className="mb-7 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredItems.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 90}>
              <GlassCard className="flex h-full flex-col p-6 md:p-7 hover:-translate-y-1">
                {/* Graphic preview */}
                <div className="mb-5">
                  <ProjectGraphic id={project.id} tall />
                </div>

                {/* Title & badges */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${priorityBadge[project.priority]}`}
                      >
                        {project.priority}
                      </span>
                      {project.demo && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Live Deployed
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-mono text-emerald-300/90">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Verified Metrics strip */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2 text-center"
                    >
                      <div className="font-mono text-xs font-bold text-white">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[10px] text-slate-400 leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-emerald-500/20 hover:brightness-110 transition-all"
                      >
                        <FaExternalLinkAlt size={11} />
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-slate-100 hover:border-emerald-400/40 hover:bg-white/[0.1] transition-all"
                    >
                      <FaGithub size={13} />
                      Source
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
                  >
                    Architecture
                    <FaChevronRight size={10} />
                  </button>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      )}

      {/* Remaining project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {regularItems.map((project, idx) => (
          <Reveal key={project.id} delayMs={idx * 55}>
            <GlassCard className="flex h-full flex-col p-5 hover:-translate-y-1">
              <div className="mb-4">
                <ProjectGraphic id={project.id} />
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${priorityBadge[project.priority]}`}
                >
                  {project.priority}
                </span>
                <div className="flex items-center gap-2 text-slate-400">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="hover:text-white transition-colors"
                  >
                    <FaGithub size={16} />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      <FaExternalLinkAlt size={13} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-white">
                {project.title}
              </h3>
              <p className="mt-0.5 text-[11px] font-mono text-sky-300/85">
                {project.subtitle}
              </p>
              <p className="mt-2.5 text-xs text-slate-300 leading-relaxed line-clamp-3">
                {project.tagline}
              </p>

              {/* Compact tech pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 5 && (
                  <span className="rounded-md border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    +{project.tech.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Deep Dive
                  <FaChevronRight size={10} />
                </button>
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-200 hover:bg-emerald-500/20 transition-colors"
                  >
                    Live
                    <FaExternalLinkAlt size={9} />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] text-slate-500">
                    Repo Only
                  </span>
                )}
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>

      {/* Frosted glass case-study modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} details`}
        >
          <div
            className="animate-modal-in glass-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 md:p-8 border border-white/15 shadow-2xl shadow-black/90"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${priorityBadge[selected.priority]}`}
                  >
                    {selected.priority}
                  </span>
                  {selected.note && (
                    <span className="text-[11px] font-mono text-slate-400">
                      {selected.note}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {selected.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-emerald-300">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 hover:bg-white/[0.12] hover:text-white transition-colors"
              >
                <FaTimes size={15} />
              </button>
            </div>

            <ProjectGraphic id={selected.id} tall />

            <p className="mt-5 text-sm text-slate-300 leading-relaxed">
              {selected.tagline}
            </p>

            {/* Architecture flow strip */}
            <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5">
              <FaLayerGroup className="text-sky-300 mr-1" size={13} />
              {selected.architecture.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-200">
                    {step}
                  </span>
                  {i < selected.architecture.length - 1 && (
                    <span className="text-emerald-400/70 font-mono text-xs">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Verified metrics */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selected.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-center"
                >
                  <div className="font-mono text-sm font-bold text-emerald-300">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="mt-6 space-y-2.5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Verified Engineering Highlights
              </h4>
              {selected.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                  <FaCheckCircle
                    className="mt-1 shrink-0 text-emerald-400"
                    size={13}
                  />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Tech */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Modal footer links */}
            <div className="mt-7 pt-5 border-t border-white/[0.09] flex flex-wrap items-center gap-3">
              {selected.demo && (
                <a
                  href={selected.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-110 transition-all"
                >
                  <FaExternalLinkAlt size={12} />
                  Open Live Demo
                </a>
              )}
              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white hover:border-emerald-400/40 hover:bg-white/[0.1] transition-all"
              >
                <FaGithub size={15} />
                View GitHub Repository
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
