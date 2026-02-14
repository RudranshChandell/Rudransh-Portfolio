export default function Footer() {
    return (
        <footer className="py-8 text-center text-slate-500 font-mono text-xs border-t border-slate-200 bg-white relative z-10">
            <div className="container mx-auto px-6 flex flex-col items-center justify-center">
                <p className="mb-2">
                    Designed & Built with <span className="text-[var(--accent)] mx-1 font-semibold">Next.js 16</span> & <span className="text-amber-600 mx-1 font-semibold">Tailwind CSS</span>
                </p>
                <p>
                    &copy; {new Date().getFullYear()} Rudransh Chandel. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
