import { ProjectGraphicId } from "@/lib/projects";

export default function ProjectGraphic({
  id,
  tall = false,
}: {
  id: ProjectGraphicId;
  tall?: boolean;
}) {
  const heightClass = tall ? "h-48 md:h-56" : "h-36";

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-white/10 bg-[#060b16]/85`}
    >
      {/* Subtle top-left glass reflection */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 42%)",
        }}
      />

      {id === "tomato-live" && (
        <svg viewBox="0 0 480 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="tl-glow" cx="52%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
            <pattern id="tl-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(148,163,184,0.09)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="480" height="200" fill="url(#tl-grid)" />
          <rect width="480" height="200" fill="url(#tl-glow)" />

          {/* GEO search rings */}
          <circle cx="240" cy="100" r="82" fill="none" stroke="rgba(56,189,248,0.16)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="240" cy="100" r="52" fill="none" stroke="rgba(52,211,153,0.28)" strokeWidth="1" />
          <circle cx="240" cy="100" r="24" fill="rgba(16,185,129,0.08)" stroke="rgba(52,211,153,0.5)" strokeWidth="1" />

          {/* Animated dispatch arcs */}
          <path
            d="M 96 142 Q 165 44 240 100 T 386 64"
            fill="none"
            stroke="#34d399"
            strokeWidth="1.8"
            className="animate-flow-dash"
          />
          <path
            d="M 140 52 Q 210 130 240 100 T 360 152"
            fill="none"
            stroke="rgba(56,189,248,0.65)"
            strokeWidth="1.4"
            className="animate-flow-dash"
          />

          {/* Nodes */}
          {[
            { cx: 96, cy: 142, label: "ORDER", color: "#38bdf8" },
            { cx: 240, cy: 100, label: "REDIS GEO", color: "#34d399" },
            { cx: 386, cy: 64, label: "RIDER #1", color: "#34d399" },
            { cx: 360, cy: 152, label: "SSE LIVE", color: "#38bdf8" },
            { cx: 140, cy: 52, label: "HMAC OK", color: "#a7f3d0" },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.cx} cy={n.cy} r="5.5" fill={n.color} />
              <circle cx={n.cx} cy={n.cy} r="10" fill="none" stroke={n.color} strokeOpacity="0.35" />
              <text
                x={n.cx}
                y={n.cy + 22}
                textAnchor="middle"
                fill="rgba(226,232,240,0.78)"
                fontSize="9"
                fontFamily="monospace"
                letterSpacing="1"
              >
                {n.label}
              </text>
            </g>
          ))}

          {/* Status Pill */}
          <rect x="18" y="16" width="128" height="22" rx="11" fill="rgba(16,185,129,0.14)" stroke="rgba(52,211,153,0.35)" />
          <circle cx="31" cy="27" r="3" fill="#34d399" />
          <text x="41" y="30" fill="#a7f3d0" fontSize="9" fontFamily="monospace">INVARIANTS: 0</text>
        </svg>
      )}

      {id === "surfacewatch" && (
        <svg viewBox="0 0 480 200" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="sw-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="200" fill="url(#sw-glow)" />

          {/* Edges */}
          <path d="M 88 100 L 182 54 M 88 100 L 182 146 M 182 54 L 296 44 M 182 54 L 296 100 M 182 146 L 296 100 M 182 146 L 296 156 M 296 44 L 398 76 M 296 100 L 398 76 M 296 100 L 398 136 M 296 156 L 398 136"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="1.2"
            fill="none"
            className="animate-flow-dash"
          />

          {/* Layered DAG */}
          {[
            { x: 52, y: 84, w: 72, h: 32, t: "ORG ROOT", c: "#34d399" },
            { x: 146, y: 38, w: 72, h: 32, t: "ASSETS", c: "#38bdf8" },
            { x: 146, y: 130, w: 72, h: 32, t: "SHADOW IT", c: "#fbbf24" },
            { x: 260, y: 28, w: 72, h: 32, t: "TECH", c: "#94a3b8" },
            { x: 260, y: 84, w: 72, h: 32, t: "API MAP", c: "#38bdf8" },
            { x: 260, y: 140, w: 72, h: 32, t: "3RD PARTY", c: "#818cf8" },
            { x: 362, y: 60, w: 74, h: 32, t: "CVE JUDGE", c: "#34d399" },
            { x: 362, y: 120, w: 74, h: 32, t: "RISK 0-100", c: "#f87171" },
          ].map((node) => (
            <g key={node.t}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="8"
                fill="rgba(15,23,42,0.9)"
                stroke={node.c}
                strokeOpacity="0.6"
                strokeWidth="1"
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 19}
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="8.2"
                fontFamily="monospace"
                letterSpacing="0.6"
              >
                {node.t}
              </text>
            </g>
          ))}

          {/* Fail-closed shield badge */}
          <rect x="18" y="16" width="132" height="22" rx="11" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.35)" />
          <text x="84" y="30" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace">ALLOWLIST GUARD</text>
        </svg>
      )}

      {id === "chaosshield" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="cs-g" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="420" height="150" fill="url(#cs-g)" />
          <path d="M 76 75 L 344 75" stroke="#34d399" strokeWidth="1.4" className="animate-flow-dash" />
          {[
            { x: 26, t: "HTTP /", s: "KAFKA", c: "#38bdf8" },
            { x: 118, t: "768D", s: "EMBED", c: "#34d399" },
            { x: 210, t: "HNSW", s: "KNN ≤0.38", c: "#a78bfa" },
            { x: 302, t: "LLAMA3", s: "SNIPPET", c: "#fbbf24" },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y="47" width="84" height="56" rx="12" fill="rgba(15,23,42,0.88)" stroke={b.c} strokeOpacity="0.55" />
              <text x={b.x + 42} y="72" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontFamily="monospace" fontWeight="700">{b.t}</text>
              <text x={b.x + 42} y="88" textAnchor="middle" fill={b.c} fontSize="8.5" fontFamily="monospace">{b.s}</text>
            </g>
          ))}
        </svg>
      )}

      {id === "kaarigar" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="kr-g" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="420" height="150" fill="url(#kr-g)" />
          <path d="M 90 50 Q 210 18 330 50" fill="none" stroke="#34d399" strokeWidth="1.5" className="animate-flow-dash" />
          <path d="M 330 100 Q 210 132 90 100" fill="none" stroke="#38bdf8" strokeWidth="1.5" className="animate-flow-dash" />
          <rect x="30" y="45" width="90" height="60" rx="12" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeOpacity="0.55" />
          <text x="75" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">CUSTOMER</text>
          <text x="75" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="monospace">JWT + RBAC</text>

          <rect x="165" y="45" width="90" height="60" rx="12" fill="rgba(16,185,129,0.12)" stroke="#34d399" strokeOpacity="0.7" />
          <text x="210" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">SPRING API</text>
          <text x="210" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="monospace">STOMP + JPA</text>

          <rect x="300" y="45" width="90" height="60" rx="12" fill="rgba(15,23,42,0.9)" stroke="#a78bfa" strokeOpacity="0.55" />
          <text x="345" y="72" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">PROVIDER</text>
          <text x="345" y="88" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">KYC + CHAT</text>
        </svg>
      )}

      {id === "radio-base" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="rb-g" cx="50%" cy="105%" r="80%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.26" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="420" height="150" fill="url(#rb-g)" />
          <path d="M 30 132 A 230 120 0 0 1 390 132" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
          <path d="M 55 110 Q 210 -8 365 92" fill="none" stroke="#38bdf8" strokeWidth="1.6" className="animate-flow-dash" />
          <circle cx="215" cy="40" r="6" fill="#34d399" />
          <circle cx="215" cy="40" r="14" fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="1" />
          <path d="M 215 40 L 185 118 L 245 118 Z" fill="rgba(52,211,153,0.12)" stroke="rgba(52,211,153,0.28)" strokeWidth="0.8" />
          <text x="215" y="135" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace" letterSpacing="1">GROUND STATION • N2YO PASS</text>
        </svg>
      )}

      {id === "waste2plate" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <circle cx="210" cy="75" r="56" fill="none" stroke="rgba(52,211,153,0.2)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="210" cy="75" r="34" fill="rgba(16,185,129,0.08)" stroke="rgba(52,211,153,0.42)" strokeWidth="1" />
          <circle cx="210" cy="75" r="7" fill="#34d399" />
          {[
            { x: 132, y: 54 },
            { x: 288, y: 48 },
            { x: 274, y: 112 },
            { x: 148, y: 108 },
          ].map((p, idx) => (
            <g key={idx}>
              <line x1="210" y1="75" x2={p.x} y2={p.y} stroke="rgba(56,189,248,0.45)" strokeWidth="1.2" className="animate-flow-dash" />
              <circle cx={p.x} cy={p.y} r="4.5" fill="#38bdf8" />
            </g>
          ))}
          <text x="210" y="140" textAnchor="middle" fill="#a7f3d0" fontSize="8.8" fontFamily="monospace" letterSpacing="0.8">FIRESTORE • 10-MIN CLOUD CRON</text>
        </svg>
      )}

      {id === "target-app" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <path d="M 74 75 L 346 75" stroke="#38bdf8" strokeWidth="1.5" className="animate-flow-dash" />
          {[
            { x: 32, t: "PR", s: "OPENED", c: "#94a3b8" },
            { x: 124, t: "JDK 22", s: "MVN TEST", c: "#38bdf8" },
            { x: 216, t: "MOCKITO", s: "VERIFIED", c: "#34d399" },
            { x: 308, t: "GH CLI", s: "MERGED", c: "#a7f3d0" },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y="49" width="80" height="52" rx="10" fill="rgba(15,23,42,0.9)" stroke={b.c} strokeOpacity="0.55" />
              <text x={b.x + 40} y="72" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontFamily="monospace" fontWeight="700">{b.t}</text>
              <text x={b.x + 40} y="88" textAnchor="middle" fill={b.c} fontSize="8" fontFamily="monospace">{b.s}</text>
            </g>
          ))}
        </svg>
      )}

      {id === "api-gateway" && (
        <svg viewBox="0 0 420 150" className="h-full w-full" aria-hidden="true">
          <rect x="26" y="24" width="166" height="102" rx="12" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.35)" strokeDasharray="4 4" />
          <text x="109" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace">PUBLIC SUBNET</text>
          <rect x="52" y="58" width="114" height="46" rx="9" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeOpacity="0.6" />
          <text x="109" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">GW :8080</text>

          <line x1="166" y1="81" x2="254" y2="81" stroke="#34d399" strokeWidth="1.5" className="animate-flow-dash" />

          <rect x="228" y="24" width="166" height="102" rx="12" fill="rgba(16,185,129,0.06)" stroke="rgba(52,211,153,0.35)" strokeDasharray="4 4" />
          <text x="311" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace">PRIVATE SUBNET</text>
          <rect x="254" y="58" width="114" height="46" rx="9" fill="rgba(15,23,42,0.9)" stroke="#34d399" strokeOpacity="0.6" />
          <text x="311" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">APP :9001</text>
        </svg>
      )}
    </div>
  );
}
