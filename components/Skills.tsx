export default function Skills() {
    const skills = {
        "Languages": ["Java (11/17)", "Python", "JavaScript", "SQL"],
        "Backend & Systems": ["Spring Boot", "REST APIs", "Multithreading", "Concurrency", "Node.js", "JVM Internals"],
        "Frontend & Databases": ["React.js", "Next.js", "PostgreSQL", "MySQL", "Firebase", "Firestore", "MongoDB"],
        "Tools": ["Docker", "Git", "Maven", "Postman", "Linux", "GitHub Actions", "AWS (Basic)"]
    };

    return (
        <section id="skills" className="py-24 px-6 md:px-20 max-w-7xl mx-auto relative z-10">
            <div className="flex items-center gap-4 mb-12">
                <span className="text-xl font-mono text-[var(--accent)] font-bold">01.</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">Technical Proficiency</h2>
                <div className="h-[1px] bg-slate-200 flex-grow ml-4"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Object.entries(skills).map(([category, items]) => (
                    <div key={category} className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-slate-200 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 group hover:-translate-y-1">
                        <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 group-hover:text-[var(--accent)] transition-colors">{category}</h3>
                        <ul className="space-y-2.5">
                            {items.map((skill) => (
                                <li key={skill} className="flex items-center text-slate-600 font-mono text-sm group-hover:text-slate-900 transition-colors">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mr-3 opacity-60 group-hover:opacity-100 transition-opacity"></span>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
