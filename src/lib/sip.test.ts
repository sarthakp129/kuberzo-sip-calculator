import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateSip,
  calculateSipSchedule,
  formatAxisINR,
  formatCompactINR,
  formatIndianNumber,
  formatINR,
  formatReadableINR,
  validateSipInputs,
} from "./sip.ts";

test("matches standard SIP calculation benchmark (5000, 12%, 10 yrs)", () => {
  const result = calculateSip({ monthlyAmount: 5000, annualReturn: 12, years: 10 });
  assert.equal(result.months, 120);
  assert.equal(result.totalInvestment, 600000);
  assert.equal(result.estimatedReturns, 561695);
  assert.equal(result.totalValue, 1161695);
});

test("handles 0% expected return without NaN", () => {
  const result = calculateSip({ monthlyAmount: 10000, annualReturn: 0, years: 5 });
  assert.equal(result.totalInvestment, 600000);
  assert.equal(result.estimatedReturns, 0);
  assert.equal(result.totalValue, 600000);
  assert.equal(result.investedShare, 100);
  assert.equal(result.returnsShare, 0);
});

test("preserves exact rupee sum invariant across varied inputs", () => {
  const cases = [
    { monthlyAmount: 100, annualReturn: 7.5, years: 1 },
    { monthlyAmount: 12500.5, annualReturn: 11.25, years: 15 },
    { monthlyAmount: 200000, annualReturn: 15, years: 30 },
    { monthlyAmount: 10000000, annualReturn: 30, years: 40 },
  ];
  for (const input of cases) {
    const result = calculateSip(input);
    assert.ok(Number.isFinite(result.totalValue));
    assert.equal(result.totalInvestment + result.estimatedReturns, result.totalValue);
  }
});

test("builds consistent year-by-year schedule matching final SIP total", () => {
  const input = { monthlyAmount: 5000, annualReturn: 12, years: 10 };
  const final = calculateSip(input);
  const rows = calculateSipSchedule(input);
  assert.equal(rows.length, 10);
  for (let i = 0; i < rows.length; i += 1) {
    assert.equal(rows[i].year, i + 1);
    assert.equal(rows[i].invested + rows[i].returns, rows[i].totalValue);
    if (i > 0) assert.ok(rows[i].totalValue > rows[i - 1].totalValue);
  }
  assert.equal(rows[9].invested, final.totalInvestment);
  assert.equal(rows[9].returns, final.estimatedReturns);
  assert.equal(rows[9].totalValue, final.totalValue);
});

test("validates comma-formatted amounts and rejects invalid inputs", () => {
  const ok = validateSipInputs({ monthlyAmount: "25,000", annualReturn: "12.5", years: "15" });
  assert.deepEqual(ok.errors, {});
  assert.deepEqual(ok.values, { monthlyAmount: 25000, annualReturn: 12.5, years: 15 });

  const bad = validateSipInputs({ monthlyAmount: "99", annualReturn: "35", years: "5.5" });
  assert.equal(bad.values, null);
  assert.ok(bad.errors.monthlyAmount);
  assert.ok(bad.errors.annualReturn);
  assert.ok(bad.errors.years);

  const garbage = validateSipInputs({ monthlyAmount: "5000abc", annualReturn: "", years: "0" });
  assert.equal(garbage.values, null);
  assert.ok(garbage.errors.monthlyAmount);
  assert.ok(garbage.errors.annualReturn);
  assert.ok(garbage.errors.years);

  const tooHigh = validateSipInputs({ monthlyAmount: "10000001", annualReturn: "-1", years: "41" });
  assert.equal(tooHigh.values, null);
  assert.ok(tooHigh.errors.monthlyAmount);
  assert.ok(tooHigh.errors.annualReturn);
  assert.ok(tooHigh.errors.years);
});

test("formats INR using Indian numbering, readable, compact, and axis units", () => {
  assert.equal(formatINR(1161695), "₹11,61,695");
  assert.equal(formatIndianNumber(200000), "2,00,000");
  assert.equal(formatReadableINR(50000), "₹50,000");
  assert.equal(formatReadableINR(1161695), "₹11.62 Lakh");
  assert.equal(formatReadableINR(15600000), "₹1.56 Crore");
  assert.equal(formatCompactINR(50000), "₹50,000");
  assert.equal(formatCompactINR(1161695), "₹11.62 L");
  assert.equal(formatCompactINR(15600000), "₹1.56 Cr");
  assert.equal(formatAxisINR(0), "₹0");
  assert.equal(formatAxisINR(60000), "₹60k");
  assert.equal(formatAxisINR(1200000), "₹12L");
  assert.equal(formatAxisINR(15000000), "₹1.5Cr");
});
