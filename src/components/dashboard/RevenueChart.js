"use client";

import { useEffect, useRef, useState } from "react";
import { cn, formatCompactCurrency, formatCurrency } from "../../utils/format";

// Categorical slots 1 & 2 from the validated reference palette (light / dark steps).
const SERIES = [
  { key: "revenue", label: "Revenue", swatch: "bg-[#257de0] dark:bg-[#338ced]", fill: "fill-[#257de0] dark:fill-[#338ced]" },
  { key: "expenses", label: "Expenses", swatch: "bg-[#f47230] dark:bg-[#e76624]", fill: "fill-[#f47230] dark:fill-[#e76624]" },
];

function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

function niceMax(v) {
  if (v <= 0) return 1000;
  const pow = 10 ** Math.floor(Math.log10(v));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * pow * 4 >= v) || 10;
  return step * pow * 4;
}

/** Grouped bars: revenue vs expenses per month, with hover tooltip and a table fallback. */
export function RevenueChart({ data }) {
  const [ref, width] = useWidth();
  const [hover, setHover] = useState(null);
  const height = 260;
  const pad = { top: 12, right: 8, bottom: 28, left: 48 };
  const innerW = Math.max(0, width - pad.left - pad.right);
  const innerH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...data.flatMap((d) => [d.revenue, d.expenses]), 0));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  const band = data.length ? innerW / data.length : 0;
  const barW = Math.max(4, Math.min(28, (band * 0.6 - 2) / 2));
  const y = (v) => pad.top + innerH - (v / max) * innerH;

  // Bar with 4px rounded top, square at the baseline.
  const barPath = (x, v) => {
    const top = y(v);
    const h = pad.top + innerH - top;
    if (h <= 0) return "";
    const r = Math.min(4, h, barW / 2);
    return `M${x},${top + h} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${top + h} Z`;
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        {SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2.5 rounded-sm", s.swatch)} /> {s.label}
          </span>
        ))}
      </div>
      <div ref={ref} className="relative w-full" style={{ height }}>
        {width > 0 && (
          <svg width={width} height={height} role="img" aria-label="Monthly revenue and expenses for the last six months">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={pad.left} x2={width - pad.right} y1={y(t)} y2={y(t)} className="stroke-border" strokeDasharray={t === 0 ? undefined : "3 3"} />
                <text x={pad.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="fill-muted-foreground text-[11px] tabular-nums">
                  {formatCompactCurrency(t)}
                </text>
              </g>
            ))}
            {data.map((d, i) => {
              const cx = pad.left + band * i + band / 2;
              const x0 = cx - barW - 1;
              return (
                <g key={d.month}>
                  {hover === i && <rect x={pad.left + band * i} y={pad.top} width={band} height={innerH} className="fill-muted/60" />}
                  <path d={barPath(x0, d.revenue)} className={SERIES[0].fill} />
                  <path d={barPath(cx + 1, d.expenses)} className={SERIES[1].fill} />
                  <text x={cx} y={height - 8} textAnchor="middle" className="fill-muted-foreground text-[11px]">
                    {d.month}
                  </text>
                  {/* Hit target: full column */}
                  <rect
                    x={pad.left + band * i}
                    y={pad.top}
                    width={band}
                    height={innerH}
                    fill="transparent"
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onTouchStart={() => setHover(i)}
                  />
                </g>
              );
            })}
          </svg>
        )}
        {hover != null && data[hover] && (
          <div
            className="pointer-events-none absolute top-2 z-10 min-w-40 rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-lg"
            style={{
              left: Math.min(Math.max(pad.left + band * hover + band / 2 - 80, 0), Math.max(0, width - 168)),
            }}
          >
            <p className="mb-1.5 font-semibold text-foreground">{data[hover].month}</p>
            {SERIES.map((s) => (
              <p key={s.key} className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <span className={cn("size-2 rounded-sm", s.swatch)} /> {s.label}
                </span>
                <span className="font-medium tabular-nums text-foreground">{formatCurrency(data[hover][s.key])}</span>
              </p>
            ))}
            <p className="mt-1 flex justify-between gap-4 border-t border-border pt-1">
              <span className="text-muted-foreground">Profit</span>
              <span className="font-medium tabular-nums text-foreground">{formatCurrency(data[hover].revenue - data[hover].expenses)}</span>
            </p>
          </div>
        )}
      </div>
      {/* Screen-reader table */}
      <table className="sr-only">
        <caption>Revenue and expenses by month</caption>
        <thead>
          <tr><th>Month</th><th>Revenue</th><th>Expenses</th></tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.month}><td>{d.month}</td><td>{formatCurrency(d.revenue)}</td><td>{formatCurrency(d.expenses)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
