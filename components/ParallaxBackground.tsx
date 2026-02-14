"use client";

import { useEffect, useState } from "react";

export default function ParallaxBackground() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            setMousePosition({
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: (event.clientY / window.innerHeight) * 2 - 1,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#ffffff]">
            {/* Dot Grid - Crisp Slate dots */}
            <div
                className="absolute inset-0 opacity-[0.6]"
                style={{
                    backgroundImage: "radial-gradient(circle, #cbd5e1 1.5px, transparent 1.5px)",
                    backgroundSize: "32px 32px",
                    transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
                    transition: "transform 0.1s ease-out",
                }}
            />

            {/* Top-left warm glow - Amber/Peach */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full opacity-[0.25]"
                style={{
                    background: "radial-gradient(circle, #fcd34d 0%, #fef3c7 40%, transparent 70%)",
                    filter: "blur(80px)",
                    transform: `translate(${mousePosition.x * 40}px, ${mousePosition.y * 40}px)`,
                    transition: "transform 0.3s ease-out",
                }}
            />

            {/* Bottom-right cool glow - Emerald/Mint */}
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full opacity-[0.25]"
                style={{
                    background: "radial-gradient(circle, #6ee7b7 0%, #d1fae5 40%, transparent 70%)",
                    filter: "blur(80px)",
                    transform: `translate(${mousePosition.x * -40}px, ${mousePosition.y * -40}px)`,
                    transition: "transform 0.3s ease-out",
                }}
            />

            {/* Subtle floating accents */}
            <div
                className="absolute top-[20%] right-[10%] w-[150px] h-[150px] border border-slate-200 rotate-45 rounded-lg"
                style={{
                    transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px) rotate(45deg)`,
                    transition: "transform 0.4s ease-out",
                }}
            />
        </div>
    );
}
