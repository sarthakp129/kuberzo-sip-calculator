"use client";

import { useState, type CSSProperties } from "react";
import { GrowthProjection } from "@/components/GrowthProjection";
import {
  DEFAULT_SIP_RAW,
  SIP_AMOUNT_PRESETS,
  SIP_LIMITS,
  calculateSip,
  calculateSipSchedule,
  formatCompactINR,
  formatINR,
  validateSipInputs,
  type SipField,
  type SipRawInputs,
} from "@/lib/sip";

const DONUT_RADIUS = 72;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

function progressStyle(value: number, min: number, max: number): CSSProperties {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  return { "--progress": `${pct}%` } as CSSProperties;
}

function clampSlider(rawValue: string, min: number, max: number, fallback: number): number {
  const parsed = Number(rawValue.replace(/,/g, "").trim());
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

function formatPreset(amount: number): string {
  return amount >= 1000 ? `₹${(amount / 1000).toString().replace(/\.0$/, "")}k` : `₹${amount}`;
}

interface FieldControlProps {
  id: SipField;
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
  inputMode: "numeric" | "decimal";
  error?: string;
  sliderMin: number;
  sliderMax: number;
  sliderStep: number;
  sliderFallback: number;
  minCaption: string;
  maxCaption: string;
  onChange: (next: string) => void;
}

function FieldControl({
  id,
  label,
  value,
  prefix,
  suffix,
  inputMode,
  error,
  sliderMin,
  sliderMax,
  sliderStep,
  sliderFallback,
  minCaption,
  maxCaption,
  onChange,
}: FieldControlProps) {
  const sliderVal = clampSlider(value, sliderMin, sliderMax, sliderFallback);
  const msgId = `${id}-msg`;

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#0B1F33]">
          {label}
        </label>
        <div
          className={`flex min-h-11 items-center rounded-xl border bg-slate-50 px-3 transition-colors focus-within:bg-white focus-within:ring-2 ${
            error
              ? "border-red-500 focus-within:border-red-600 focus-within:ring-red-100"
              : "border-slate-300 focus-within:border-blue-600 focus-within:ring-blue-100"
          }`}
        >
          {prefix && (
            <span className="mr-1 text-sm font-semibold text-slate-600 select-none">
              {prefix}
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode={inputMode}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={msgId}
            className="w-24 sm:w-28 bg-transparent text-right text-base font-bold tabular-nums text-[#0B1F33] outline-none"
          />
          {suffix && (
            <span className="ml-1.5 text-sm font-medium text-slate-600 select-none whitespace-nowrap">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={sliderStep}
        value={sliderVal}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`${label} slider`}
        style={progressStyle(sliderVal, sliderMin, sliderMax)}
        className="sip-slider"
      />

      <div id={msgId} className="min-h-5 text-xs">
        {error ? (
          <p role="alert" className="flex items-center gap-1.5 font-medium text-red-700">
            <svg
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 6Zm0 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        ) : (
          <div className="flex justify-between text-slate-600">
            <span>{minCaption}</span>
            <span>{maxCaption}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function SipCalculator() {
  const [inputs, setInputs] = useState<SipRawInputs>(DEFAULT_SIP_RAW);

  const { values, errors } = validateSipInputs(inputs);
  const result = values ? calculateSip(values) : null;
  const schedule = values ? calculateSipSchedule(values) : null;

  const isModified =
    inputs.monthlyAmount !== DEFAULT_SIP_RAW.monthlyAmount ||
    inputs.annualReturn !== DEFAULT_SIP_RAW.annualReturn ||
    inputs.years !== DEFAULT_SIP_RAW.years;

  const updateField = (field: SipField, next: string) => {
    setInputs((prev) => ({ ...prev, [field]: next }));
  };

  const investedLen = result ? (result.investedShare / 100) * DONUT_CIRCUMFERENCE : 0;
  const returnsLen = result ? (result.returnsShare / 100) * DONUT_CIRCUMFERENCE : 0;
  const wealthMultiple =
    result && result.totalInvestment > 0
      ? (result.totalValue / result.totalInvestment).toFixed(2)
      : null;

  return (
    <div className="space-y-8">
      <section
        id="calculator"
        aria-label="SIP Calculator"
        className="scroll-mt-20 bg-white rounded-3xl border border-slate-200/70 shadow-[0_16px_48px_-18px_rgba(11,31,51,0.18)] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Inputs column */}
          <div className="lg:col-span-6 p-5 sm:p-8 lg:p-9 space-y-6">
            <div className="flex items-start justify-between gap-3">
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
                    <path d="M16 7h6v6" />
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#0B1F33] tracking-tight">
                    Investment <span className="text-blue-600">Details</span>
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Type a value or drag a slider to recalculate instantly.
                  </p>
                </div>
              </div>

              {isModified && (
                <button
                  type="button"
                  onClick={() => setInputs(DEFAULT_SIP_RAW)}
                  className="shrink-0 min-h-9 rounded-lg px-2.5 text-xs font-semibold text-blue-700 hover:bg-[#F3F8FE] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="space-y-5">
              <div className="space-y-3">
                <FieldControl
                  id="monthlyAmount"
                  label="Monthly Investment Amount (₹)"
                  value={inputs.monthlyAmount}
                  prefix="₹"
                  inputMode="decimal"
                  error={errors.monthlyAmount}
                  sliderMin={SIP_LIMITS.monthlyAmount.sliderMin}
                  sliderMax={SIP_LIMITS.monthlyAmount.sliderMax}
                  sliderStep={SIP_LIMITS.monthlyAmount.step}
                  sliderFallback={SIP_LIMITS.monthlyAmount.default}
                  minCaption="₹500"
                  maxCaption="₹2L slider (max ₹1 Cr)"
                  onChange={(v) => updateField("monthlyAmount", v)}
                />
                <div className="flex flex-wrap gap-2" role="group" aria-label="Quick monthly amounts">
                  {SIP_AMOUNT_PRESETS.map((amount) => {
                    const active = values?.monthlyAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => updateField("monthlyAmount", String(amount))}
                        aria-pressed={active}
                        className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 tabular-nums ${
                          active
                            ? "bg-blue-600 text-white shadow-sm"
                            : "bg-[#F3F8FE] text-[#0B1F33] border border-blue-100 hover:bg-blue-100/70"
                        }`}
                      >
                        {formatPreset(amount)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <FieldControl
                id="annualReturn"
                label="Expected Annual Return (%)"
                value={inputs.annualReturn}
                suffix="% p.a."
                inputMode="decimal"
                error={errors.annualReturn}
                sliderMin={SIP_LIMITS.annualReturn.sliderMin}
                sliderMax={SIP_LIMITS.annualReturn.sliderMax}
                sliderStep={SIP_LIMITS.annualReturn.step}
                sliderFallback={SIP_LIMITS.annualReturn.default}
                minCaption="0%"
                maxCaption="30%"
                onChange={(v) => updateField("annualReturn", v)}
              />

              <FieldControl
                id="years"
                label="Investment Period (Years)"
                value={inputs.years}
                suffix="Yr"
                inputMode="numeric"
                error={errors.years}
                sliderMin={SIP_LIMITS.years.sliderMin}
                sliderMax={SIP_LIMITS.years.sliderMax}
                sliderStep={SIP_LIMITS.years.step}
                sliderFallback={SIP_LIMITS.years.default}
                minCaption="1 Yr"
                maxCaption="40 Yr"
                onChange={(v) => updateField("years", v)}
              />
            </div>
          </div>

          {/* Results column */}
          <div className="lg:col-span-6 bg-[#F4F7FB] border-t lg:border-t-0 lg:border-l border-slate-200/80 p-5 sm:p-8 lg:p-9 flex flex-col justify-between gap-5">
            <p className="sr-only" role="status" aria-atomic="true">
              {result
                ? `Total estimated value ${formatINR(result.totalValue)}, from ${formatINR(result.totalInvestment)} invested and ${formatINR(result.estimatedReturns)} estimated returns.`
                : "Enter valid investment values to calculate returns."}
            </p>

            {/* Signature Kuberzo dark navy highlight card */}
            <div className="relative overflow-hidden rounded-2xl bg-[#0B1F33] p-5 sm:p-6 text-white shadow-[0_10px_28px_-12px_rgba(11,31,51,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-300">
                  Total Estimated Value
                </p>
                {wealthMultiple && (
                  <span className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 tabular-nums whitespace-nowrap">
                    {wealthMultiple}× invested
                  </span>
                )}
              </div>
              <p className="relative mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums break-words">
                {result ? formatINR(result.totalValue) : "—"}
              </p>
              <p className="relative mt-1 text-xs text-slate-300">
                {result
                  ? `After ${result.months} monthly SIPs (${values!.years} ${values!.years === 1 ? "year" : "years"})`
                  : "Fix the highlighted inputs to see your estimate."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_16px_-10px_rgba(11,31,51,0.12)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] shrink-0" aria-hidden="true" />
                    Total Investment
                  </span>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {result ? `${result.investedShare.toFixed(1)}%` : "—"}
                  </span>
                </div>
                <p className="mt-1.5 text-xl font-bold text-[#0B1F33] tabular-nums break-words">
                  {result ? formatINR(result.totalInvestment) : "—"}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_4px_16px_-10px_rgba(11,31,51,0.12)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#059669] shrink-0" aria-hidden="true" />
                    Estimated Returns
                  </span>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {result ? `${result.returnsShare.toFixed(1)}%` : "—"}
                  </span>
                </div>
                <p className="mt-1.5 text-xl font-bold text-emerald-700 tabular-nums break-words">
                  {result ? formatINR(result.estimatedReturns) : "—"}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 pt-1">
              <div className="relative h-40 w-40 shrink-0">
                <svg
                  viewBox="0 0 200 200"
                  role="img"
                  aria-label={
                    result
                      ? `Breakdown: ${result.investedShare.toFixed(1)}% total investment and ${result.returnsShare.toFixed(1)}% estimated returns`
                      : "Breakdown chart waiting for valid inputs"
                  }
                  className="h-full w-full"
                >
                  <title>Investment vs Estimated Returns</title>
                  <circle
                    cx="100"
                    cy="100"
                    r={DONUT_RADIUS}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="20"
                  />
                  {result && (
                    <g transform="rotate(-90 100 100)">
                      <circle
                        cx="100"
                        cy="100"
                        r={DONUT_RADIUS}
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="20"
                        strokeDasharray={`${investedLen} ${DONUT_CIRCUMFERENCE}`}
                        strokeDashoffset={0}
                        className="sip-arc transition-[stroke-dasharray,stroke-dashoffset] duration-300 ease-out"
                      />
                      <circle
                        cx="100"
                        cy="100"
                        r={DONUT_RADIUS}
                        fill="none"
                        stroke="#059669"
                        strokeWidth="20"
                        strokeDasharray={`${returnsLen} ${DONUT_CIRCUMFERENCE}`}
                        strokeDashoffset={-investedLen}
                        className="sip-arc transition-[stroke-dasharray,stroke-dashoffset] duration-300 ease-out"
                      />
                    </g>
                  )}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-5">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                    Est. Value
                  </span>
                  <span className="mt-0.5 text-base font-bold text-[#0B1F33] tabular-nums">
                    {result ? formatCompactINR(result.totalValue) : "—"}
                  </span>
                </div>
              </div>

              <p className="text-xs font-medium text-slate-600 tabular-nums text-center">
                {result
                  ? `Invested ${result.investedShare.toFixed(1)}% · Returns ${result.returnsShare.toFixed(1)}%`
                  : "Chart updates when inputs are valid"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <GrowthProjection schedule={schedule} />
    </div>
  );
}
