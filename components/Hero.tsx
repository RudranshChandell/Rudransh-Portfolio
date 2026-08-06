import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Hero() {
    return (
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 max-w-7xl mx-auto pt-32 pb-20 relative z-10 gap-12">
            {/* Left: Text */}
            <div className="flex-1 space-y-8 animate-fade-in-up">

                <div>
                    <span className="section-label mb-2 block">Analytical Tech Leader & Software Engineer</span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] text-slate-900">
                        Rudransh <br />
                        <span className="text-slate-500">Chandel.</span>
                    </h1>
                </div>

                {/* Contact info chips */}
                <div className="flex flex-col gap-2 text-slate-500 font-mono text-sm">
                    <span className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-[var(--accent)]" /> Greater Noida, India
                    </span>
                    <span className="flex items-center gap-2">
                        <FaPhoneAlt className="text-[var(--accent)]" /> +91-9580472494
                    </span>
                </div>

                {/* Professional Summary */}
                <p className="max-w-xl text-lg text-slate-600 leading-relaxed border-l-4 border-[var(--accent)] pl-6 bg-slate-50/50 py-2 rounded-r-lg">
                    Software & Systems Engineer specializing in <span className="text-slate-900 font-semibold">Java, Spring Boot, Microservices, and AI Data Analytics</span>.
                    Published researcher (<span className="text-slate-900 font-medium">IEEE ICIPTM / JSTEA</span>) and competitive problem solver with <span className="text-slate-900 font-semibold">600+ algorithms solved</span> and LeetCode 100 Days Badge 2026.
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-6 pt-2">
                    <Link href="https://github.com/RudranshChandell" target="_blank"
                        className="text-slate-400 hover:text-slate-900 transition-colors transform hover:-translate-y-1">
                        <FaGithub size={28} />
                    </Link>
                    <Link href="https://www.linkedin.com/in/rudransh-chandel/" target="_blank"
                        className="text-slate-400 hover:text-[#0077b5] transition-colors transform hover:-translate-y-1">
                        <FaLinkedin size={28} />
                    </Link>
                    <Link
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=rudransh.anshusingh@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-[var(--accent)] transition-colors transform hover:-translate-y-1"
                    >
                        <FaEnvelope size={28} />
                    </Link>

                    <Link href="https://github.com/RudranshChandell?tab=repositories" target="_blank" rel="noopener noreferrer">
                        <button className="ml-4 px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 transition-all">
                            View Work
                        </button>
                    </Link>
                    <a href="/certificates/Rudransh_Chandel_Resume.pdf" target="_blank" rel="noopener noreferrer" className="ml-4 px-6 py-3 border border-[var(--accent)] text-[var(--accent)] font-semibold rounded hover:bg-emerald-50 transition-all">
                        Resume
                    </a>
                </div>
            </div>

            {/* Right: Profile Image */}
            <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0 relative group">
                <div className="relative w-72 h-72 md:w-96 md:h-96">
                    {/* Light theme accent blob */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 to-amber-200 rounded-2xl rotate-6 opacity-60 blur-2xl"></div>

                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-white border-4 border-white">
                        <Image
                            src="/PF.jpeg"
                            alt="Rudransh Chandel"
                            fill
                            className="object-cover object-top hover:scale-105 transition-transform duration-700"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
