"use client";

import { Signal } from "@/lib/types";

export default function PerformanceChart({ signals }: { signals: Signal[] }) {
  const closed = signals
    .filter((s) => s.status === "CLOSED" && s.closedAt)
    .sort(
      (a, b) =>
        new Date(a.closedAt!).getTime() - new Date(b.closedAt!).getTime()
    );

  if (closed.length === 0) return null;

  const dataPoints = closed.reduce<
    { pips: number; label: string; result: typeof closed[number]["result"] }[]
  >((acc, s) => {
    const prev = acc.length > 0 ? acc[acc.length - 1].pips : 0;
    acc.push({ pips: prev + (s.pipsGain ?? 0), label: s.pair, result: s.result });
    return acc;
  }, []);

  const maxPips = Math.max(...dataPoints.map((d) => d.pips), 0);
  const minPips = Math.min(...dataPoints.map((d) => d.pips), 0);
  const range = maxPips - minPips || 1;
  const padding = range * 0.15;

  const chartWidth = 600;
  const chartHeight = 200;

  const points = dataPoints.map((d, i) => {
    const x = (i / (dataPoints.length - 1 || 1)) * chartWidth;
    const y =
      chartHeight -
      ((d.pips - minPips + padding) / (range + padding * 2)) * chartHeight;
    return { x, y, ...d };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  return (
    <div className="bg-card-bg border border-card-border rounded-xl p-5">
      <h3 className="text-sm font-medium text-text-secondary mb-4">
        Cumulative Performance (Pips)
      </h3>
      <svg
        viewBox={`-30 -10 ${chartWidth + 60} ${chartHeight + 30}`}
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-green)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent-green)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const val = minPips - padding + (range + padding * 2) * (1 - frac);
          const y = chartHeight * frac;
          return (
            <g key={frac}>
              <line
                x1={0}
                y1={y}
                x2={chartWidth}
                y2={y}
                stroke="var(--card-border)"
                strokeDasharray="4 4"
              />
              <text
                x={-8}
                y={y + 4}
                textAnchor="end"
                fill="var(--text-tertiary)"
                fontSize="10"
                fontFamily="var(--font-geist-mono)"
              >
                {Math.round(val)}
              </text>
            </g>
          );
        })}

        <path d={areaD} fill="url(#areaGrad)" />
        <path
          d={pathD}
          fill="none"
          stroke="var(--accent-green)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill={p.result === "WIN" ? "var(--accent-green)" : "var(--accent-red)"}
              stroke="var(--card-bg)"
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={chartHeight + 16}
              textAnchor="middle"
              fill="var(--text-tertiary)"
              fontSize="9"
              fontFamily="var(--font-geist-mono)"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
