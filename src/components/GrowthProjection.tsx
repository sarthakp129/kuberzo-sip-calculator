"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { formatAxisINR, formatINR, formatReadableINR, type SipYearRow } from "@/lib/sip";

interface GrowthProjectionProps {
  schedule: SipYearRow[] | null;
}

const CHART_W = 760;
const CHART_H = 268;
const PAD = { top: 18, right: 16, bottom: 32, left: 62 };
const PLOT_W = CHART_W - PAD.left - PAD.right;
const PLOT_H = CHART_H - PAD.top - PAD.bottom;

function niceMax(value: number): number {
  if (value <= 0) return 100;
  const step = Math.pow(10, Math.floor(Math.log10(value)));
  const ratio = value / step;
  if (ratio <= 1.2) return 1.2 * step;
  if (ratio <= 1.5) return 1.5 * step;
  if (ratio <= 2) return 2 * step;
  if (ratio <= 2.5) return 2.5 * step;
  if (ratio <= 3) return 3 * step;
  if (ratio <= 4) return 4 * step;
  if (ratio <= 5) return 5 * step;
  if (ratio <= 6) return 6 * step;
  if (ratio <= 8) return 8 * step;
  return 10 * step;
}

function shouldLabelYear(year: number, total: number): boolean {
  if (year === total) return true;
  if (total <= 12) return true;
  const step = total <= 22 ? 2 : total <= 32 ? 5 : 10;
  if (year === 1) return total - year >= step;
  return year % step === 0 && total - year >= Math.ceil(step * 0.5);
}

export function GrowthProjection({ schedule }: GrowthProjectionProps) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const count = schedule?.length ?? 0;
  const activeRow =
    schedule && count > 0
      ? schedule.find((r) => r.year === hoveredYear) ?? schedule[count - 1]
      : null;

  const yMax = schedule && count > 0 ? niceMax(schedule[count - 1].totalValue) : 100;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);

  const slotW = count > 0 ? PLOT_W / count : PLOT_W;
  const barW = Math.min(34, Math.max(4, slotW * 0.68));

  return (
    <Reveal>
      <section
        id="projection"
        aria-label="Year-by-year growth projection"
        className="scroll-mt-20 bg-white rounded-3xl border border-slate-200/70 shadow-[0_12px_36px_-18px_rgba(11,31,51,0.14)] overflow-hidden"
      >
        <div className="p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F8FE] border border-blue-100 text-blue-600"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3v18h18" />
                  <path d="M8 17v-5" />
                  <path d="M13 17V9" />
                  <path d="M18 17V6" />
                </svg>
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#0B1F33] tracking-tight">
                  Growth <span className="text-blue-600">Projection</span>
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  Year-by-year breakdown of invested capital and compounded returns.
                </p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Projection view"
              className="inline-flex rounded-xl bg-[#F4F7FB] p-1 border border-slate-200/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === "chart"}
                onClick={() => setView("chart")}
                className={`min-h-9 px-3.5 rounded-lg text-xs font-semibold transition active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  view === "chart"
                    ? "bg-white text-[#0B1F33] shadow-sm"
                    : "text-slate-600 hover:text-[#0B1F33]"
                }`}
              >
                Chart
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === "table"}
                onClick={() => setView("table")}
                className={`min-h-9 px-3.5 rounded-lg text-xs font-semibold transition active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  view === "table"
                    ? "bg-white text-[#0B1F33] shadow-sm"
                    : "text-slate-600 hover:text-[#0B1F33]"
                }`}
              >
                Table
              </button>
            </div>
          </div>

          {!schedule || count === 0 ? (
            <div className="rounded-2xl bg-[#F8FAFC] border border-dashed border-slate-300 px-6 py-12 text-center text-sm text-slate-600">
              Enter valid SIP inputs above to visualize your year-by-year wealth projection.
            </div>
          ) : view === "chart" ? (
            <div key="chart" className="anim-panel-fade space-y-4">
              {activeRow && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 font-bold text-[#0B1F33]">
                    <span className="inline-flex items-center rounded-md bg-[#0B1F33] px-2.5 py-0.5 text-xs font-semibold text-white num-readable">
                      Year {activeRow.year}
                    </span>
                    <span className="text-slate-600 font-medium hidden sm:inline">
                      {hoveredYear === null ? "Final year" : "Selected year"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 num-readable">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
                      Invested <strong className="text-[#0B1F33]">{formatINR(activeRow.invested)}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <span className="h-2.5 w-2.5 rounded-sm bg-[#059669]" aria-hidden="true" />
                      Returns <strong className="text-emerald-700">{formatINR(activeRow.returns)}</strong>
                    </span>
                    <span className="text-slate-600">
                      Total <strong className="text-[#0B1F33]">{formatINR(activeRow.totalValue)}</strong>
                      {activeRow.totalValue >= 1e5 && (
                        <span className="ml-1.5 text-xs font-medium text-blue-700">
                          ({formatReadableINR(activeRow.totalValue)})
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              )}

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                  role="img"
                  aria-label={`Stacked bar chart showing annual SIP growth over ${count} ${count === 1 ? "year" : "years"}`}
                  className="w-full min-w-[340px] h-auto select-none"
                  onMouseLeave={() => setHoveredYear(null)}
                >
                  {ticks.map((val, idx) => {
                    const y = PAD.top + PLOT_H - (val / yMax) * PLOT_H;
                    return (
                      <g key={idx}>
                        <line
                          x1={PAD.left}
                          x2={CHART_W - PAD.right}
                          y1={y}
                          y2={y}
                          stroke={idx === 0 ? "#CBD5E1" : "#E2E8F0"}
                          strokeDasharray={idx === 0 ? undefined : "4 4"}
                        />
                        <text
                          x={PAD.left - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-600 text-[11px] font-semibold num-readable"
                        >
                          {formatAxisINR(val)}
                        </text>
                      </g>
                    );
                  })}

                  {schedule.map((row, idx) => {
                    const cx = PAD.left + slotW * idx + slotW / 2;
                    const x = cx - barW / 2;
                    const investedH = (row.invested / yMax) * PLOT_H;
                    const returnsH = (row.returns / yMax) * PLOT_H;
                    const investedY = PAD.top + PLOT_H - investedH;
                    const returnsY = investedY - returnsH;
                    const isActive = activeRow?.year === row.year;
                    const dimmed = hoveredYear !== null && !isActive;

                    return (
                      <g
                        key={row.year}
                        tabIndex={0}
                        role="button"
                        aria-label={`Year ${row.year}: Invested ${formatINR(row.invested)}, Returns ${formatINR(row.returns)}, Total ${formatINR(row.totalValue)}`}
                        onMouseEnter={() => setHoveredYear(row.year)}
                        onFocus={() => setHoveredYear(row.year)}
                        onBlur={() => setHoveredYear(null)}
                        onClick={() => setHoveredYear(row.year)}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={PAD.left + slotW * idx}
                          y={PAD.top}
                          width={slotW}
                          height={PLOT_H}
                          fill={isActive && hoveredYear !== null ? "rgba(37,99,235,0.06)" : "transparent"}
                        />
                        <g
                          style={{ opacity: dimmed ? 0.45 : 1 }}
                          className="sip-arc transition-opacity duration-150"
                        >
                          <g
                            style={{ animationDelay: `${Math.min(idx * 16, 320)}ms` }}
                            className="anim-bar-rise"
                          >
                            <rect
                              x={x}
                              y={investedY}
                              width={barW}
                              height={Math.max(0, investedH)}
                              rx={row.returns === 0 ? 3 : 0}
                              fill="#2563EB"
                            />
                            {returnsH > 0 && (
                              <rect
                                x={x}
                                y={returnsY}
                                width={barW}
                                height={Math.max(0, returnsH)}
                                rx={Math.min(4, barW / 2)}
                                fill="#059669"
                              />
                            )}
                          </g>
                        </g>
                        {shouldLabelYear(row.year, count) && (
                          <text
                            x={cx}
                            y={CHART_H - 10}
                            textAnchor="middle"
                            className={`text-[11px] num-readable ${
                              isActive ? "fill-[#0B1F33] font-bold" : "fill-slate-600 font-medium"
                            }`}
                          >
                            {count <= 10 ? `Yr ${row.year}` : row.year}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          ) : (
            <div
              key="table"
              className="anim-panel-fade max-h-[340px] overflow-auto rounded-2xl border border-slate-200/80"
            >
              <table className="w-full text-left border-collapse text-sm">
                <thead className="sticky top-0 bg-[#F4F7FB] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="py-3.5 px-4">Year</th>
                    <th className="py-3.5 px-4 text-right">Invested</th>
                    <th className="py-3.5 px-4 text-right">Est. Returns</th>
                    <th className="py-3.5 px-4 text-right">Total Value</th>
                    <th className="py-3.5 px-4 text-right hidden sm:table-cell">Gain</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white num-readable">
                  {schedule.map((row) => {
                    const gainPct = row.invested > 0 ? (row.returns / row.invested) * 100 : 0;
                    return (
                      <tr key={row.year} className="hover:bg-[#F8FAFC] transition-colors">
                        <td className="py-3 px-4 font-semibold text-[#0B1F33] whitespace-nowrap">
                          Year {row.year}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-800 whitespace-nowrap">
                          {formatINR(row.invested)}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-emerald-700 whitespace-nowrap">
                          {formatINR(row.returns)}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-[#0B1F33] whitespace-nowrap">
                          {formatINR(row.totalValue)}
                        </td>
                        <td className="py-3 px-4 text-right text-xs font-semibold text-emerald-700 hidden sm:table-cell whitespace-nowrap">
                          +{gainPct.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </Reveal>
  );
}
