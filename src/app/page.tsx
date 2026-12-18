import { Reveal } from "@/components/Reveal";
import { SipCalculator } from "@/components/SipCalculator";

function BrandMark() {
  return (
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
  );
}

const SIP_INSIGHTS = [
  {
    title: "Power of Compounding",
    description:
      "Earnings generate their own earnings each month, helping long-term portfolios accelerate in later years.",
    icon: (
      <>
        <path d="M16 7h6v6" />
        <path d="m22 7-8.5 8.5-5-5L2 17" />
      </>
    ),
  },
  {
    title: "Rupee Cost Averaging",
    description:
      "Investing a fixed sum every month buys more units when markets dip and fewer when prices rise.",
    icon: (
      <>
        <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
        <path d="M8 16H3v5" />
      </>
    ),
  },
  {
    title: "Disciplined Investing",
    description:
      "Consistent monthly contributions build wealth steadily without needing to guess market highs or lows.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-[#0B1F33]/95 backdrop-blur-sm text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#calculator" className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg">
            <BrandMark />
            <span className="text-xl font-bold tracking-tight">Kuberzo</span>
          </a>

          <nav aria-label="Page sections" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200">
            <a href="#calculator" className="hover:text-white transition-colors">
              Calculator
            </a>
            <a href="#projection" className="hover:text-white transition-colors">
              Projection
            </a>
            <a href="#insights" className="hover:text-white transition-colors">
              Why SIP
            </a>
          </nav>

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
        <section className="relative overflow-hidden bg-[#0B1F33] text-white pt-9 pb-20 sm:pt-12 sm:pb-24 px-4 sm:px-6">
          <div
            aria-hidden="true"
            className="anim-glow-drift pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_75%_20%,rgba(37,99,235,0.24),transparent_65%),radial-gradient(ellipse_50%_60%_at_15%_80%,rgba(27,74,121,0.38),transparent_70%)]"
          />
          <div className="relative max-w-5xl mx-auto">
            <span className="anim-fade-up inline-flex items-center rounded-full border border-blue-400/25 bg-blue-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-300">
              Smart Investing Starts Here
            </span>
            <h1
              style={{ animationDelay: "70ms" }}
              className="anim-fade-up mt-3 text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-tight"
            >
              SIP <span className="text-blue-400">Calculator</span>
            </h1>
            <p
              style={{ animationDelay: "130ms" }}
              className="anim-fade-up mt-2.5 max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed"
            >
              Plan your Systematic Investment Plan with clarity. Estimate your total investment, returns, and maturity value in real time.
            </p>
          </div>
        </section>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-14 pb-16 space-y-12">
          <SipCalculator />

          <section id="insights" aria-labelledby="insights-heading" className="scroll-mt-20">
            <Reveal className="text-center max-w-xl mx-auto mb-7">
              <h2 id="insights-heading" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F33]">
                Why Invest Through <span className="text-blue-600">SIP</span>
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Simple habits designed for consistent, long-term wealth creation.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SIP_INSIGHTS.map((item, idx) => (
                <Reveal key={item.title} delayMs={idx * 80} className="h-full">
                  <article className="h-full bg-white rounded-3xl border border-slate-200/70 shadow-[0_10px_30px_-16px_rgba(11,31,51,0.12)] p-6 text-center flex flex-col items-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(11,31,51,0.2)] hover:border-blue-100">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F8FE] border border-blue-100 text-blue-600"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {item.icon}
                      </svg>
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0B1F33] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-[#0B1F33] text-slate-300 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pb-10">
            <div className="md:col-span-6 space-y-3.5">
              <div className="flex items-center gap-2.5">
                <BrandMark />
                <span className="text-xl font-bold tracking-tight text-white">Kuberzo</span>
              </div>
              <p className="max-w-sm text-sm text-slate-300 leading-relaxed">
                Simple, transparent, and goal-based SIP planning to help you visualize long-term wealth creation.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                On This Page
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#calculator" className="text-slate-300 hover:text-white transition-colors">
                    SIP Calculator
                  </a>
                </li>
                <li>
                  <a href="#projection" className="text-slate-300 hover:text-white transition-colors">
                    Growth Projection
                  </a>
                </li>
                <li>
                  <a href="#insights" className="text-slate-300 hover:text-white transition-colors">
                    Why Invest via SIP
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                Explore Kuberzo
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://kuberzo.com/offerings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Offerings
                  </a>
                </li>
                <li>
                  <a
                    href="https://kuberzo.com/portfolio-review"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Portfolio Review
                  </a>
                </li>
                <li>
                  <a
                    href="https://kuberzo.com/tools"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    All Calculators
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400 leading-relaxed">
            <p className="max-w-2xl">
              Estimates assume constant monthly compounding for illustration only. Mutual fund investments are subject to market risks; please read all scheme-related documents carefully.
            </p>
            <p className="text-slate-300 font-medium shrink-0">SIP Planning Tool</p>
          </div>
        </div>
      </footer>
    </>
  );
}
