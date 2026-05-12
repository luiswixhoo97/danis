type Node = { x: number; y: number };

// Hand-tuned positions across the plane so the graph reads well at any aspect.
const nodes: Node[] = [
  { x: 4, y: 8 }, { x: 12, y: 18 }, { x: 22, y: 6 }, { x: 32, y: 14 },
  { x: 44, y: 4 }, { x: 54, y: 12 }, { x: 64, y: 6 }, { x: 76, y: 16 },
  { x: 86, y: 8 }, { x: 94, y: 22 },

  { x: 8, y: 28 }, { x: 18, y: 36 }, { x: 28, y: 30 }, { x: 38, y: 40 },
  { x: 48, y: 32 }, { x: 58, y: 42 }, { x: 70, y: 30 }, { x: 80, y: 38 },
  { x: 90, y: 30 },

  { x: 4, y: 50 }, { x: 14, y: 56 }, { x: 24, y: 50 }, { x: 34, y: 60 },
  { x: 46, y: 52 }, { x: 56, y: 60 }, { x: 66, y: 50 }, { x: 76, y: 58 },
  { x: 88, y: 52 }, { x: 96, y: 62 },

  { x: 10, y: 72 }, { x: 20, y: 80 }, { x: 30, y: 72 }, { x: 40, y: 82 },
  { x: 50, y: 74 }, { x: 60, y: 84 }, { x: 70, y: 76 }, { x: 82, y: 84 },
  { x: 92, y: 78 },

  { x: 6, y: 92 }, { x: 18, y: 96 }, { x: 32, y: 94 }, { x: 46, y: 96 },
  { x: 58, y: 92 }, { x: 72, y: 96 }, { x: 86, y: 94 }, { x: 96, y: 90 },
];

// Connect each node to its 2 nearest neighbors → an organic web.
function buildLinks(): Array<[number, number]> {
  const seen = new Set<string>();
  const links: Array<[number, number]> = [];
  nodes.forEach((n, i) => {
    const nearest = nodes
      .map((m, j) => ({ j, d: Math.hypot(m.x - n.x, m.y - n.y) }))
      .filter((m) => m.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    nearest.forEach(({ j }) => {
      const a = Math.min(i, j);
      const b = Math.max(i, j);
      const key = `${a}-${b}`;
      if (!seen.has(key)) {
        seen.add(key);
        links.push([a, b]);
      }
    });
  });
  return links;
}

const links = buildLinks();

// Drifting geometric shapes — placed across the plane.
type Shape = {
  kind: "hex" | "tri" | "ring" | "square" | "dot-ring" | "plus";
  top: string;
  left: string;
  size: number;
  drift: "drift-a" | "drift-b" | "drift-c" | "drift-d" | "drift-e";
  delay: string;
  opacity: number;
};

const shapes: Shape[] = [
  { kind: "hex",      top: "8%",  left: "6%",  size: 56, drift: "drift-a", delay: "0s",   opacity: 0.55 },
  { kind: "ring",     top: "14%", left: "82%", size: 72, drift: "drift-c", delay: "2s",   opacity: 0.5  },
  { kind: "tri",      top: "26%", left: "44%", size: 44, drift: "drift-b", delay: "4s",   opacity: 0.45 },
  { kind: "square",   top: "34%", left: "16%", size: 38, drift: "drift-d", delay: "1s",   opacity: 0.4  },
  { kind: "dot-ring", top: "44%", left: "70%", size: 84, drift: "drift-e", delay: "6s",   opacity: 0.45 },
  { kind: "plus",     top: "52%", left: "30%", size: 28, drift: "drift-a", delay: "3s",   opacity: 0.5  },
  { kind: "hex",      top: "58%", left: "88%", size: 48, drift: "drift-b", delay: "8s",   opacity: 0.4  },
  { kind: "tri",      top: "66%", left: "8%",  size: 52, drift: "drift-c", delay: "5s",   opacity: 0.55 },
  { kind: "ring",     top: "72%", left: "52%", size: 64, drift: "drift-d", delay: "9s",   opacity: 0.45 },
  { kind: "square",   top: "78%", left: "78%", size: 36, drift: "drift-e", delay: "7s",   opacity: 0.4  },
  { kind: "plus",     top: "86%", left: "22%", size: 26, drift: "drift-a", delay: "11s",  opacity: 0.45 },
  { kind: "dot-ring", top: "92%", left: "60%", size: 58, drift: "drift-b", delay: "10s",  opacity: 0.5  },
];

export function BackgroundNetwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base gradient backdrop, theme-aware */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 12% -8%, var(--bloom-cyan), transparent 60%), radial-gradient(900px 520px at 110% 10%, var(--bloom-indigo), transparent 65%), radial-gradient(1200px 800px at 50% 140%, var(--bloom-deep), transparent 70%), var(--bg-base)",
        }}
      />

      {/* Subtle technical grid */}
      <div className="absolute inset-0 bg-grid opacity-70" />

      {/* The animated network — covers the full page plane */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: "var(--net-svg-opacity, 0.52)" }}
        role="presentation"
      >
        <defs>
          <linearGradient id="bgLineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--net-line-from)" }} />
            <stop offset="100%" style={{ stopColor: "var(--net-line-to)" }} />
          </linearGradient>
          <radialGradient id="bgNodeGlow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              style={{ stopColor: "var(--net-node)", stopOpacity: 1 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "var(--net-node)", stopOpacity: 0 }}
            />
          </radialGradient>
          <filter id="bgSoftGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="0.28" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Static connecting lines */}
        <g
          stroke="url(#bgLineGrad)"
          strokeWidth="0.08"
          fill="none"
          opacity="0.85"
        >
          {links.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
            />
          ))}
        </g>

        {/* Animated dashed sub-set, flowing along the edges */}
        <g
          style={{ stroke: "var(--net-line-dashed)" }}
          strokeWidth="0.1"
          strokeDasharray="0.6 1.4"
          fill="none"
          opacity="0.55"
          className="animate-dash"
        >
          {links.slice(0, 22).map(([a, b], i) => (
            <line
              key={`d-${i}`}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
            />
          ))}
        </g>

        {/* Nodes with pulsing glow — smaller radius to avoid obscuring text */}
        <g filter="url(#bgSoftGlow)">
          {nodes.map((n, i) => (
            <g key={i}>
              <circle
                cx={n.x}
                cy={n.y}
                r="0.75"
                fill="url(#bgNodeGlow)"
                className="animate-node"
                style={{ animationDelay: `${(i % 9) * 0.55}s` }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r="0.22"
                style={{ fill: "var(--net-node-core)" }}
              />
            </g>
          ))}
        </g>

        {/* Slow orbiting decorative rings */}
        <g>
          <circle
            cx="50"
            cy="50"
            r="56"
            style={{
              stroke: "var(--net-line-dashed)",
              transformOrigin: "50% 50%",
            }}
            strokeOpacity="0.22"
            strokeWidth="0.2"
            fill="none"
            strokeDasharray="0.6 4"
            className="animate-orbit"
          />
          <circle
            cx="50"
            cy="50"
            r="38"
            style={{
              stroke: "var(--net-line-from)",
              transformOrigin: "50% 50%",
            }}
            strokeOpacity="0.22"
            strokeWidth="0.18"
            fill="none"
            strokeDasharray="0.4 5"
            className="animate-orbit-reverse"
          />
        </g>
      </svg>

      {/* Floating geometric shapes layer — wireframe style */}
      <div className="absolute inset-0">
        {shapes.map((s, i) => (
          <FloatingShape key={i} {...s} />
        ))}
      </div>

      {/* Soft vignette to keep edges legible */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, transparent 55%, var(--vignette-edge) 100%)`,
        }}
      />

      {/* Bottom fade so the footer sits cleanly */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background: `linear-gradient(to top, var(--bg-base), transparent)`,
        }}
      />
    </div>
  );
}

function FloatingShape({ kind, top, left, size, drift, delay, opacity }: Shape) {
  return (
    <div
      className={drift}
      style={{
        position: "absolute",
        top,
        left,
        width: size,
        height: size,
        opacity,
        animationDelay: delay,
        color: "var(--net-shape)",
      }}
    >
      <ShapeSvg kind={kind} />
    </div>
  );
}

function ShapeSvg({ kind }: { kind: Shape["kind"] }) {
  const sw = 1.2;
  const stroke = { stroke: "currentColor" };
  const accent = { fill: "var(--net-shape-strong)" };
  switch (kind) {
    case "hex":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <polygon
            points="50,4 92,28 92,72 50,96 8,72 8,28"
            fill="none"
            style={stroke}
            strokeWidth={sw}
          />
          <circle cx="50" cy="50" r="2.5" style={accent} />
        </svg>
      );
    case "tri":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <polygon
            points="50,6 96,90 4,90"
            fill="none"
            style={stroke}
            strokeWidth={sw}
          />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            style={stroke}
            strokeWidth={sw}
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            style={stroke}
            strokeWidth={sw * 0.7}
            strokeDasharray="3 4"
          />
          <circle cx="50" cy="4" r="2.5" style={accent} />
        </svg>
      );
    case "square":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="6"
            fill="none"
            style={stroke}
            strokeWidth={sw}
            transform="rotate(45 50 50)"
          />
        </svg>
      );
    case "dot-ring":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <g style={{ fill: "currentColor" }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const x = 50 + Math.cos(a) * 42;
              const y = 50 + Math.sin(a) * 42;
              return <circle key={i} cx={x} cy={y} r="1.6" />;
            })}
          </g>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            style={stroke}
            strokeOpacity="0.4"
            strokeWidth={sw * 0.5}
            strokeDasharray="1 4"
          />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path
            d="M50 14 V86 M14 50 H86"
            fill="none"
            style={stroke}
            strokeWidth={sw * 1.6}
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="3" style={accent} />
        </svg>
      );
  }
}
