import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export default function Education() {
    return (
        <section id="education" className="py-24 px-6 md:px-20 max-w-5xl mx-auto mb-20 relative z-10">
            <div className="flex items-center gap-4 mb-12">
                <span className="text-xl font-mono text-[var(--accent)] font-bold">04.</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">Academic Background</h2>
                <div className="h-[1px] bg-slate-200 flex-grow ml-4"></div>
            </div>

            <div className="space-y-6">
                {/* Education Card */}
                <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-300 to-amber-300 rounded-lg opacity-20 blur transition duration-1000 group-hover:opacity-40"></div>
                    <div className="relative bg-white p-6 rounded-lg border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">B.Tech in Information Technology</h3>
                            <p className="text-[var(--accent)] font-semibold text-sm mt-1">Noida Institute of Engineering and Technology (NIET)</p>
                            <p className="text-slate-600 text-sm mt-2"><span className="font-semibold">Relevant Coursework:</span> Data Structures & Algorithms, Systems Design, Probability & Statistics, OOP, Operating Systems, DBMS, Networks</p>
                        </div>
                        <div className="mt-4 md:mt-0 text-right">
                            <p className="text-slate-800 font-mono text-base font-bold bg-emerald-50 text-[var(--accent)] px-3 py-1 rounded border border-emerald-100 inline-block">CGPA: 8.20 / 10.0</p>
                            <p className="text-slate-500 text-xs mt-1 font-mono">Expected Graduation: 2027</p>
                        </div>
                    </div>
                </div>

                {/* Certifications & CTA */}
                <div className="grid grid-cols-1 gap-6">
                    <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all">
                        <span className="text-xs font-bold text-[var(--accent)] mb-3 block tracking-wider">CERTIFICATIONS & PROFESSIONAL TRAINING</span>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">Data Streaming Engineer Foundations</span> – Confluent Certification (July 2026, Cert. No. 190194030) (<a href="/certificates/Kafka_Certificate_Confluent.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline font-medium">View Certificate</a>).</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">SDE (Java) NIET College Industry Program</span> – NCET Plus Certificate of Recognition (August 2026, Grade A+, Score: 77.05%, Cert. ID: 1e823c2e-26af-4a70-8090-762bb572f7b7) (<a href="/certificates/NCET_Certificate.pdf" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline font-medium">View Certificate</a>).</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">Data Structures & Algorithms using Java</span> – NPTEL Certification (IIT Kharagpur, Cert. No. NPTEL24CS96S351300768).</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">Java Developer Roadmap</span> (Java, OOP, Spring Boot) – ProPeers Certification.</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">Java Programming & Database SQL</span> – Infosys Springboard Certifications.</span>
                            </li>
                            <li className="flex items-start gap-3 text-sm text-slate-700">
                                <span className="text-[var(--accent)] mt-1">▹</span>
                                <span><span className="font-semibold text-slate-900">Full-Stack Web Development Bootcamp</span> – Udemy (61.5 hrs, Dr. Angela Yu).</span>
                            </li>
                        </ul>
                    </div>

                    <Link href="https://github.com/RudranshChandell/LeetCode-Solution" target="_blank" rel="noopener noreferrer" className="block w-full bg-white p-6 rounded-lg border border-slate-200 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-emerald-500/10 transition-all group cursor-pointer">
                        <span className="text-xs font-bold text-[var(--accent)] mb-2 block tracking-wider">PROBLEM SOLVING</span>
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-[var(--accent)] transition-colors">LeetCode Solutions</h3>
                            <FaGithub size={20} className="text-slate-400 group-hover:text-slate-800" />
                        </div>
                        <p className="text-sm text-slate-600">View my comprehensive collection of data structure and algorithm solutions.</p>
                    </Link>
                </div>
            </div>
        </section>
    );
}
