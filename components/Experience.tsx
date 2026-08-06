import Link from "next/link";
import { FaExternalLinkAlt, FaBriefcase, FaFlask, FaTrophy } from "react-icons/fa";

export default function Experience() {
    return (
        <section id="experience" className="py-24 px-6 md:px-20 max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-4 mb-12">
                <span className="text-xl font-mono text-[var(--accent)] font-bold">02.</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">Experience & Research</h2>
                <div className="h-[1px] bg-slate-200 flex-grow ml-4"></div>
            </div>

            <div className="space-y-12">
                {/* Featured Research Publication */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-xl shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-700 pointer-events-none"></div>
                    
                    <div className="flex items-center gap-3 text-emerald-400 font-mono text-sm mb-3">
                        <FaFlask size={16} />
                        <span className="tracking-wider uppercase font-semibold">Featured Research Publication</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-300">ICIPTM-2026 / JSTEA Journal</span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 leading-snug">
                        AI-Enabled Visual Analytics for Queer Representation of Transgender Rights and Equality in Digitization Era
                    </h3>

                    <p className="text-slate-300 text-base leading-relaxed mb-6 max-w-4xl">
                        Delivered high-impact research presented at the International Conference (ICIPTM-2026) and published in the JSTEA journal. Advocated for inclusive visual cultures by analyzing how AI and symbolic imagery challenge rigid gender binaries, aligning data science with global social justice and digital inclusion policies.
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-700/60">
                        <div className="flex flex-wrap gap-2">
                            {["AI & Visual Analytics", "Digital Inclusion", "Quantitative Analytics", "IEEE Standard", "JSTEA"].map((tag) => (
                                <span key={tag} className="text-xs font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-3 py-1 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <Link
                            href="https://jstea.in/articles/JSTEA-2604444"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-emerald-600 text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-emerald-500/20 transition-all group/btn"
                        >
                            <span>Read Article on JSTEA</span>
                            <FaExternalLinkAlt size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Experience & Achievements Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Engineering Experience */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 text-slate-800 font-bold text-xl border-b border-slate-200 pb-3">
                            <FaBriefcase className="text-[var(--accent)]" />
                            <h3>Engineering Experience</h3>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all space-y-3">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">MyAnatomy (NIET NCET Industry Program)</h4>
                                    <p className="text-sm font-semibold text-[var(--accent)]">Backend Engineer</p>
                                </div>
                                <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">Jan 2026 – Present</span>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Engineering scalable backend modules and services from scratch for the flagship <strong>GrowGenie</strong> product.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Developing high-performance, reusable data flow architectures to support low-latency system operations and high concurrent user demands.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all space-y-3">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">JPMorgan Chase & Co.</h4>
                                    <p className="text-sm font-semibold text-[var(--accent)]">Software Engineering Virtual Experience</p>
                                </div>
                                <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">Oct 2025 – Nov 2025</span>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Engineered modular backend components focused on system reliability, fault tolerance, and high availability for financial workloads.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Built 3 event-driven Kafka pipelines for real-time financial transaction processing using producer-consumer patterns.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Implemented REST API Controllers, H2 in-memory database integration, and automated stream metrics.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all space-y-3">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <div>
                                    <h4 className="text-lg font-bold text-slate-800">CodSoft</h4>
                                    <p className="text-sm font-semibold text-[var(--accent)]">Software Engineering Intern</p>
                                </div>
                                <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">Jul 2024 – Aug 2024</span>
                            </div>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Programmed multi-threaded Java utilities leveraging strict OOP principles to optimize memory distribution and CPU background task execution.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[var(--accent)] font-bold">▹</span>
                                    <span>Refactored legacy monolithic logic into modular layers, minimizing software defects and speeding up deployment cycles.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Competitive Achievements & Hackathons */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 text-slate-800 font-bold text-xl border-b border-slate-200 pb-3">
                            <FaTrophy className="text-amber-500" />
                            <h3>Competitive Engineering & Achievements</h3>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="bg-amber-100 text-amber-700 p-2 rounded-lg font-bold text-xs mt-0.5 whitespace-nowrap">RUNNER-UP</span>
                                <div>
                                    <h4 className="text-base font-bold text-slate-800">Christ University (Boardroom Battles), Pune</h4>
                                    <p className="text-xs font-mono text-slate-500">Feb 2026</p>
                                    <p className="text-sm text-slate-600 mt-1">Applied advanced quantitative analytics to simulate and solve complex economic sandbox scenarios; engineered and deployed high-performance software solutions under tight constraints.</p>
                                </div>
                            </div>

                            <div className="h-[1px] bg-slate-100"></div>

                            <div className="flex items-start gap-3">
                                <span className="bg-emerald-100 text-emerald-700 p-2 rounded-lg font-bold text-xs mt-0.5 whitespace-nowrap">RANK 7</span>
                                <div>
                                    <h4 className="text-base font-bold text-slate-800">Code-A-Thon 2.0 (NIET)</h4>
                                    <p className="text-xs font-mono text-slate-500">March 2025</p>
                                    <p className="text-sm text-slate-600 mt-1">Secured 7th Rank out of 200+ competing engineers by delivering algorithmically optimized code within strict execution timeframes.</p>
                                </div>
                            </div>

                            <div className="h-[1px] bg-slate-100"></div>

                            <div className="flex items-start gap-3">
                                <span className="bg-indigo-100 text-indigo-700 p-2 rounded-lg font-bold text-xs mt-0.5 whitespace-nowrap">TOP 150</span>
                                <div>
                                    <h4 className="text-base font-bold text-slate-800">Microsoft Azure & CSI HackStasy 2025</h4>
                                    <p className="text-xs font-mono text-slate-500">Apr 2025 • SRM IST Delhi NCR</p>
                                    <p className="text-sm text-slate-600 mt-1">Selected among the Top 150 Teams Nationally in elite cloud and AI hackathon competition.</p>
                                </div>
                            </div>

                            <div className="h-[1px] bg-slate-100"></div>

                            <div className="flex items-start gap-3">
                                <span className="bg-emerald-100 text-emerald-700 p-2 rounded-lg font-bold text-xs mt-0.5 whitespace-nowrap">BADGE 2026</span>
                                <div>
                                    <h4 className="text-base font-bold text-slate-800">LeetCode 100 Days Badge 2026</h4>
                                    <p className="text-sm text-slate-600 mt-1">Awarded for consistent algorithm optimization and solving 600+ complex DSA problems across arrays, trees, dynamic programming, and system design.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
