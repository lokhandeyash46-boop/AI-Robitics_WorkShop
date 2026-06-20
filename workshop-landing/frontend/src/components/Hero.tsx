export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* circuit grid backdrop */}
      <div className="absolute inset-0 bg-circuit-grid bg-grid opacity-60" aria-hidden="true" />
      <div
        className="absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-circuit/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-16 w-64 h-64 rounded-full bg-mint/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <p className="font-mono text-xs sm:text-sm tracking-[0.2em] text-mint mb-5 uppercase">
              <span className="inline-block animate-pulse">●</span> system booting — kidrove learning labs
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] mb-5">
              Build a robot.
              <br />
              Teach it to <span className="text-spark">think.</span>
            </h1>
            <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8">
              A 4-week live online lab where 8–14 year olds design, code and power up
              their very first AI-driven robot — one block, one circuit, one bright idea
              at a time.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#register"
                className="w-full sm:w-auto inline-flex justify-center items-center px-7 py-3.5 rounded-full bg-spark text-ink font-semibold text-base shadow-[0_8px_24px_-6px_rgba(255,178,0,0.6)] hover:bg-spark/90 active:scale-[0.98] transition"
              >
                Enroll Now — ₹2,999
              </a>
              <a
                href="#details"
                className="w-full sm:w-auto inline-flex justify-center items-center px-7 py-3.5 rounded-full border border-white/25 text-white font-medium hover:bg-white/10 transition"
              >
                See workshop details
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start font-mono text-xs text-white/50 uppercase tracking-wide">
              <span>Ages 8–14</span>
              <span>·</span>
              <span>100% Online</span>
              <span>·</span>
              <span>Starts 15 Jul 2026</span>
            </div>
          </div>

          {/* Signature visual: a hand-built "robot id card" rendered in CSS/SVG,
              standing in for a product photo while keeping the page lightweight. */}
          <div className="flex-1 w-full max-w-sm">
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur p-6 shadow-2xl">
              <div className="flex items-center justify-between font-mono text-[11px] text-mint/80 mb-5 uppercase tracking-widest">
                <span>unit_01.bot</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" /> online
                </span>
              </div>
              <svg viewBox="0 0 200 180" className="w-full h-auto" role="img" aria-label="Illustration of a friendly robot">
                <rect x="55" y="20" width="90" height="70" rx="16" fill="#1B33B0" />
                <circle cx="80" cy="52" r="10" fill="#FFB200" />
                <circle cx="120" cy="52" r="10" fill="#16C79A" />
                <rect x="75" y="70" width="50" height="8" rx="4" fill="#0E1626" opacity="0.4" />
                <rect x="40" y="100" width="120" height="60" rx="18" fill="#2A4DF0" />
                <rect x="60" y="118" width="80" height="26" rx="8" fill="#0E1626" opacity="0.3" />
                <circle cx="80" cy="131" r="6" fill="#FFB200" />
                <circle cx="100" cy="131" r="6" fill="#16C79A" />
                <circle cx="120" cy="131" r="6" fill="#FF5D5D" />
                <line x1="100" y1="20" x2="100" y2="6" stroke="#FFB200" strokeWidth="3" strokeLinecap="round" />
                <circle cx="100" cy="4" r="4" fill="#FFB200" />
                <rect x="10" y="108" width="28" height="14" rx="7" fill="#1B33B0" />
                <rect x="162" y="108" width="28" height="14" rx="7" fill="#1B33B0" />
              </svg>
              <p className="text-center text-white/60 text-sm mt-3 font-mono">
                preview: project you'll ship by week 4
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
