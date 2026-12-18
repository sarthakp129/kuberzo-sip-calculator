export type SipField = "monthlyAmount" | "annualReturn" | "years";

export interface SipRawInputs {
  monthlyAmount: string;
  annualReturn: string;
  years: string;
}

export interface SipInput {
  monthlyAmount: number;
  annualReturn: number;
  years: number;
}

export interface SipResult {
  months: number;
  totalInvestment: number;
  estimatedReturns: number;
  totalValue: number;
  investedShare: number;
  returnsShare: number;
}

export interface SipYearRow {
  year: number;
  invested: number;
  returns: number;
  totalValue: number;
}

export type SipErrors = Partial<Record<SipField, string>>;

export const SIP_AMOUNT_PRESETS = [2500, 5000, 10000, 25000] as const;

export const SIP_LIMITS = {
  monthlyAmount: { min: 100, max: 10_000_000, sliderMin: 500, sliderMax: 200_000, step: 500, default: 5000 },
  annualReturn: { min: 0, max: 30, sliderMin: 0, sliderMax: 30, step: 0.5, default: 12 },
  years: { min: 1, max: 40, sliderMin: 1, sliderMax: 40, step: 1, default: 10 },
} as const;

export const DEFAULT_SIP_RAW: SipRawInputs = {
  monthlyAmount: String(SIP_LIMITS.monthlyAmount.default),
  annualReturn: String(SIP_LIMITS.annualReturn.default),
  years: String(SIP_LIMITS.years.default),
};

const DECIMAL_RE = /^-?\d+(\.\d+)?$/;
const INTEGER_RE = /^-?\d+$/;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrNumberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

function parseStrict(raw: string, pattern: RegExp, stripCommas = false): number | null {
  const cleaned = (stripCommas ? raw.replace(/,/g, "") : raw).trim();
  if (!cleaned || !pattern.test(cleaned)) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function validateSipInputs(raw: SipRawInputs): {
  values: SipInput | null;
  errors: SipErrors;
} {
  const errors: SipErrors = {};

  const monthlyAmount = parseStrict(raw.monthlyAmount, DECIMAL_RE, true);
  if (monthlyAmount === null) {
    errors.monthlyAmount = "Enter a valid monthly amount.";
  } else if (monthlyAmount < SIP_LIMITS.monthlyAmount.min || monthlyAmount > SIP_LIMITS.monthlyAmount.max) {
    errors.monthlyAmount = `Enter an amount between ${formatINR(SIP_LIMITS.monthlyAmount.min)} and ${formatINR(SIP_LIMITS.monthlyAmount.max)}.`;
  }

  const annualReturn = parseStrict(raw.annualReturn, DECIMAL_RE);
  if (annualReturn === null) {
    errors.annualReturn = "Enter a valid return rate.";
  } else if (annualReturn < SIP_LIMITS.annualReturn.min || annualReturn > SIP_LIMITS.annualReturn.max) {
    errors.annualReturn = `Enter a rate between ${SIP_LIMITS.annualReturn.min}% and ${SIP_LIMITS.annualReturn.max}%.`;
  }

  const years = parseStrict(raw.years, INTEGER_RE);
  if (years === null) {
    errors.years = "Enter whole years (e.g. 10).";
  } else if (years < SIP_LIMITS.years.min || years > SIP_LIMITS.years.max) {
    errors.years = `Enter a period between ${SIP_LIMITS.years.min} and ${SIP_LIMITS.years.max} years.`;
  }

  if (Object.keys(errors).length > 0 || monthlyAmount === null || annualReturn === null || years === null) {
    return { values: null, errors };
  }

  return {
    values: { monthlyAmount, annualReturn, years },
    errors,
  };
}

// Beginning-of-month (annuity-due) compounding, matching standard Indian SIP calculators.
export function calculateSip({ monthlyAmount, annualReturn, years }: SipInput): SipResult {
  const months = years * 12;
  const totalInvestment = Math.round(monthlyAmount * months);
  const monthlyRate = annualReturn / 12 / 100;

  const rawTotal =
    monthlyRate === 0
      ? monthlyAmount * months
      : monthlyAmount * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);

  const totalValue = Math.round(rawTotal);
  const estimatedReturns = totalValue - totalInvestment;
  const investedShare = totalValue > 0 ? (totalInvestment / totalValue) * 100 : 0;
  const returnsShare = totalValue > 0 ? 100 - investedShare : 0;

  return { months, totalInvestment, estimatedReturns, totalValue, investedShare, returnsShare };
}

export function calculateSipSchedule(input: SipInput): SipYearRow[] {
  const rows: SipYearRow[] = [];
  for (let year = 1; year <= input.years; year += 1) {
    const r = calculateSip({ ...input, years: year });
    rows.push({
      year,
      invested: r.totalInvestment,
      returns: r.estimatedReturns,
      totalValue: r.totalValue,
    });
  }
  return rows;
}

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

export function formatIndianNumber(value: number): string {
  return inrNumberFormatter.format(value);
}

export function formatReadableINR(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Crore`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} Lakh`;
  return formatINR(amount);
}

export function formatCompactINR(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)} L`;
  return formatINR(amount);
}

export function formatAxisINR(amount: number): string {
  if (amount === 0) return "₹0";
  const abs = Math.abs(amount);
  const sign = amount < 0 ? "-" : "";
  const trim = (n: number) => n.toFixed(n >= 100 ? 0 : 1).replace(/\.0$/, "");
  if (abs >= 1e7) return `${sign}₹${trim(abs / 1e7)}Cr`;
  if (abs >= 1e5) return `${sign}₹${trim(abs / 1e5)}L`;
  if (abs >= 1e3) return `${sign}₹${trim(abs / 1e3)}k`;
  return `${sign}₹${Math.round(abs)}`;
}
