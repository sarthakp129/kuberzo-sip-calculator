# Kuberzo SIP Calculator

A responsive Systematic Investment Plan (SIP) calculator built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, styled after [kuberzo.com](https://kuberzo.com).

## Features

- **Inputs (synced text box + slider):** Monthly Investment Amount (₹), Expected Annual Return (%), Investment Period (Years)
- **Live results:** Total Investment, Estimated Returns, Total Estimated Value, wealth multiple, and an interactive SVG donut breakdown
- **Validation:** Strict parsing (supports comma-formatted amounts like `25,000`), range checks (`₹100–₹1,00,00,000`, `0%–30%`, `1–40` whole years), and accessible inline alerts (`role="alert"`)
- **Zero chart/icon bloat:** Native `Intl.NumberFormat("en-IN")`, inline SVG donut ring, and `Geist` typography

## Formula

Beginning-of-month (annuity-due) SIP compounding, matching standard Indian mutual fund calculators (e.g., `₹5,000/mo` at `12%` for `10` years → `₹6,00,000` invested, `₹5,61,695` returns, `₹11,61,695` total):

```text
FV = P × [((1 + r)^n − 1) / r] × (1 + r)
```

where `r = annualReturn / 12 / 100` and `n = years × 12`. When `annualReturn = 0`, `FV = P × n`.

## Local Setup

```bash
npm install
npm run dev       # http://localhost:3000
npm test          # unit tests for SIP math, validation & INR formatting
npm run typecheck # TypeScript check
npm run build     # production build
```

## Deploy

Import the GitHub repo into Vercel (zero extra configuration or environment variables needed) and click **Deploy**.
