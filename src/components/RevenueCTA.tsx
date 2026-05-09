export default function RevenueCTA() {
  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="absolute -top-32 left-1/3 h-[480px] w-[480px] rounded-full bg-blue/15 blur-[140px]" />
        <div className="absolute -bottom-32 right-1/3 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[140px]" />
      </div>
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[44px] font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-[68px]">
          Sell more this week.{" "}
          <span className="bg-gradient-to-r from-blue-2 via-violet-2 to-rose-2 bg-clip-text text-transparent">Forecast it next.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-ink-muted">
          Connect your inbox in three minutes. The first lead lands today. The first deal closes by Friday.
        </p>

        <form className="mx-auto mt-9 grid max-w-md gap-3 sm:grid-cols-[1fr_auto]">
          <input type="email" required placeholder="you@startup.com" className="rounded-md border border-rule-stronger bg-bg-2 px-5 py-3.5 text-[14.5px] outline-none focus:border-blue" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue to-violet px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.35)] hover:from-blue-2 hover:to-violet-2">
            Start free trial
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>
      </div>
    </section>
  );
}
