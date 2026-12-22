"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("#projects");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      for (const link of [...navLinks].reverse()) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 160) {
            setActive(link.href);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4">
      {/* Hairline reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/[0.04] z-50">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass-pill px-5 py-3 shadow-2xl shadow-black/50"
            : "bg-slate-950/30 backdrop-blur-md border border-white/[0.07] px-5 py-3.5"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-500/12 font-mono text-xs font-bold text-emerald-300">
              RC
            </span>
            <span className="text-sm md:text-base">
              Rudransh <span className="text-slate-400 font-normal">Chandel</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link, idx) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-3.5 py-1.5 text-sm transition-all ${
                    isActive
                      ? "bg-white/[0.09] text-white border border-white/12 shadow-inner"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] border border-transparent"
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[11px] text-emerald-400/80">
                    0{idx + 1}
                  </span>
                  {link.label}
                </a>
              );
            })}
            <a
              href="/certificates/Rudransh_Chandel_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 btn-shimmer rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-1.5 text-sm font-medium text-emerald-200 hover:bg-emerald-500/25 hover:text-white transition-all"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden rounded-lg border border-white/10 bg-white/[0.05] p-2 text-slate-200 hover:text-white"
          >
            {menuOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3 md:hidden">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.07] hover:text-white"
              >
                <span className="mr-2 font-mono text-xs text-emerald-400">
                  0{idx + 1}.
                </span>
                {link.label}
              </a>
            ))}
            <a
              href="/certificates/Rudransh_Chandel_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-center text-sm font-medium text-emerald-200"
            >
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
