import { SipCalculator } from "@/components/SipCalculator";

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-[#0B1F33] text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="9" fill="#2563EB" />
              <path
                d="M9 21L14 16L17.5 19.5L23 12M23 12H18.5M23 12V16.5"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xl font-bold tracking-tight">Kuberzo</span>
          </div>

          <a
            href="https://kuberzo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] whitespace-nowrap cursor-pointer"
          >
            Visit Kuberzo
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#0B1F33] via-[#133454] to-[#1B4A79] text-white pt-8 pb-18 sm:pt-10 sm:pb-20 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              SIP Calculator
            </h1>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-200 leading-relaxed">
              Estimate your total investment, returns, and maturity value as you adjust monthly SIP inputs.
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 pb-12 space-y-5">
          <SipCalculator />

          <div className="rounded-xl bg-white border border-slate-200/80 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
            <p className="leading-relaxed">
              <span className="font-semibold text-[#0B1F33]">Formula (monthly SIP, beginning of month):</span>{" "}
              <code className="font-mono text-[#0B1F33] bg-slate-100 px-1.5 py-0.5 rounded">
                FV = P × [((1 + r)ⁿ − 1) / r] × (1 + r)
              </code>
            </p>
            <p className="shrink-0">r = annual rate / 1200 · n = years × 12</p>
          </div>
        </div>
      </main>

      <footer className="bg-[#0B1F33] text-slate-200 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs leading-relaxed">
          <p className="max-w-2xl text-slate-300">
            Illustrative estimates assuming constant monthly compounding. Mutual fund investments are subject to market risks; returns are not guaranteed.
          </p>
          <p className="font-medium text-slate-200 shrink-0">Kuberzo Assignment</p>
        </div>
      </footer>
    </>
  );
}
