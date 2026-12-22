"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tint: "emerald" | "cyan" | "slate";
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    const mouse = { x: width * 0.5, y: height * 0.35, active: false };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodeCount = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + Math.random() * 1.4,
      tint: i % 5 === 0 ? "emerald" : i % 4 === 0 ? "cyan" : "slate",
    }));

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update nodes
      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }
      }

      // Draw subtle architectural edges
      const maxDist = 148;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14;
            ctx.strokeStyle =
              a.tint === "emerald" || b.tint === "emerald"
                ? `rgba(52, 211, 153, ${alpha})`
                : a.tint === "cyan" || b.tint === "cyan"
                  ? `rgba(56, 189, 248, ${alpha * 0.9})`
                  : `rgba(148, 163, 184, ${alpha * 0.7})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Cursor tether lines
        if (mouse.active) {
          const mdx = a.x - mouse.x;
          const mdy = a.y - mouse.y;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < 170) {
            const alpha = (1 - mDist / 170) * 0.28;
            ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        const fill =
          n.tint === "emerald"
            ? "rgba(52, 211, 153, 0.75)"
            : n.tint === "cyan"
              ? "rgba(56, 189, 248, 0.7)"
              : "rgba(203, 213, 225, 0.42)";
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#05080f]"
      aria-hidden="true"
    >
      {/* Deep ambient radial gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% -10%, rgba(16, 185, 129, 0.14), transparent 62%), radial-gradient(ellipse 65% 50% at 88% 35%, rgba(56, 189, 248, 0.11), transparent 60%), radial-gradient(ellipse 70% 55% at 10% 82%, rgba(20, 184, 166, 0.09), transparent 62%)",
        }}
      />

      {/* Drifting soft glass orbs */}
      <div
        className="animate-orb-drift absolute -top-24 -left-24 w-[42vw] h-[42vw] max-w-[620px] max-h-[620px] rounded-full opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.42) 0%, rgba(15, 118, 110, 0.12) 45%, transparent 72%)",
          filter: "blur(90px)",
        }}
      />
      <div
        className="animate-orb-drift-slow absolute top-[22%] -right-28 w-[38vw] h-[38vw] max-w-[540px] max-h-[540px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.36) 0%, rgba(14, 116, 144, 0.1) 48%, transparent 72%)",
          filter: "blur(95px)",
        }}
      />
      <div
        className="animate-orb-drift absolute -bottom-32 left-[30%] w-[44vw] h-[44vw] max-w-[640px] max-h-[640px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.38) 0%, rgba(15, 23, 42, 0) 68%)",
          filter: "blur(100px)",
        }}
      />

      {/* Architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern" />

      {/* Interactive constellation node canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-85" />

      {/* Subtle physical glass film grain */}
      <div className="absolute inset-0 bg-noise" />
    </div>
  );
}
