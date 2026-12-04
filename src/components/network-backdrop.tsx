import { useMemo } from "react";

type Node = { x: number; y: number; r: number; dur: number };

/**
 * Restrained multi-agent motif: a slowly drifting network graph rendered as
 * low-opacity SVG. Deterministic layout so SSR and hydration agree.
 */
export function NetworkBackdrop({ className = "" }: { className?: string }) {
  const { nodes, edges } = useMemo(() => {
    const count = 26;
    const list: Node[] = [];
    for (let i = 0; i < count; i++) {
      const golden = (i * 137.508 * Math.PI) / 180;
      const radius = 8 + (i / count) * 40;
      list.push({
        x: Number((50 + Math.cos(golden) * radius * 1.55).toFixed(3)),
        y: Number((50 + Math.sin(golden) * radius).toFixed(3)),
        r: 0.35 + ((i * 7) % 5) * 0.12,
        dur: 8 + ((i * 3) % 7),
      });
    }
    const links: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const a = list[i]!;
        const b = list[j]!;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 17) links.push([i, j]);
      }
    }
    return { nodes: list, edges: links };
  }, []);

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="net-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent-blue)" />
          <stop offset="100%" stopColor="var(--accent-violet)" />
        </linearGradient>
      </defs>
      <g opacity="0.28">
        {edges.map(([i, j], k) => {
          const a = nodes[i]!;
          const b = nodes[j]!;
          return (
            <line
              key={k}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="url(#net-grad)"
              strokeWidth="0.09"
            />
          );
        })}
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.r} fill="url(#net-grad)">
            <animate
              attributeName="opacity"
              values="0.35;1;0.35"
              dur={`${n.dur}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>
    </svg>
  );
}
