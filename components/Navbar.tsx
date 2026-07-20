"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
    { label: "Skills", href: "#skills" },
    { label: "Experience & Research", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm"
                    : "bg-transparent border-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-20 flex items-center justify-between h-16">
                <Link href="/" className="font-bold text-lg tracking-tight text-slate-800">
                    RC<span className="text-[var(--accent)]">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm text-slate-600 hover:text-[var(--accent)] transition-colors font-medium"
                        >
                            <span className="text-[var(--accent)] font-mono text-xs mr-1 opacity-60">0{i + 1}.</span>
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=rudransh.anshusingh@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm px-4 py-2 border border-[var(--accent)] text-[var(--accent)] rounded-lg hover:bg-emerald-50 transition-all font-medium"
                    >
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    );
}
