import { SipCalculator } from "@/components/SipCalculator";

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-[#0B1F33]/95 backdrop-blur-sm text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {/* Geometric hexagonal cube mark inspired by Kuberzo's brand aesthetic */}
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M16 2.5L28 9.5V22.5L16 29.5L4 22.5V9.5L16 2.5Z" fill="#1E3A5F" />
              <path d="M16 2.5L28 9.5L16 16.5L4 9.5L16 2.5Z" fill="#E2E8F0" />
              <path d="M4 9.5L16 16.5V29.5L4 22.5V9.5Z" fill="#94A3B8" />
              <path d="M28 9.5L16 16.5V29.5L28 22.5V9.5Z" fill="#0F172A" />
              <path
                d="M16 11L21 14V19.5L16 22.5"
                stroke="#60A5FA"
                strokeWidth="2"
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
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F33] whitespace-nowrap cursor-pointer"
          >
            Visit Kuberzo
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M7 13L13 7M13 7H8.5M13 7V11.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#0B1F33] text-white pt-8 pb-20 sm:pt-11 sm:pb-24 px-4 sm:px-6">
          {/* Subtle ambient radial glow matching kuberzo.com's dark navy sections */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_20%,rgba(37,99,235,0.22),transparent_65%),radial-gradient(ellipse_50%_60%_at_15%_80%,rgba(27,74,121,0.35),transparent_70%)]"
          />
          <div className="relative max-w-5xl mx-auto">
            <span className="inline-flex items-center rounded-full border border-blue-400/25 bg-blue-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-300">
              Smart Investing Starts Here
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
              SIP <span className="text-blue-400">Calculator</span>
            </h1>
            <p className="mt-2.5 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
              Plan your Systematic Investment Plan with clarity. Estimate your total investment, returns, and maturity value in real time.
            </p>
          </div>
        </section>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-14 pb-12 space-y-5">
          <SipCalculator />

          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(11,31,51,0.08)] px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
            <p className="leading-relaxed">
              <span className="font-semibold text-[#0B1F33]">Formula (monthly SIP, beginning of month):</span>{" "}
              <code className="font-mono text-[#0B1F33] bg-[#F3F8FE] border border-blue-100 px-1.5 py-0.5 rounded">
                FV = P × [((1 + r)ⁿ − 1) / r] × (1 + r)
              </code>
            </p>
            <p className="shrink-0">r = annual rate / 1200 · n = years × 12</p>
          </div>
        </div>
      </main>

      <footer className="bg-[#0B1F33] text-slate-200 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs leading-relaxed">
          <p className="max-w-2xl text-slate-300">
            Illustrative estimates assuming constant monthly compounding. Mutual fund investments are subject to market risks; returns are not guaranteed.
          </p>
          <p className="font-medium text-slate-200 shrink-0">Kuberzo Assignment</p>
        </div>
      </footer>
    </>
  );
}
