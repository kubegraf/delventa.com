const BARS = [
  { label: "W-12", high: 84, mid: 62, low: 48 },
  { label: "W-11", high: 92, mid: 72, low: 56 },
  { label: "W-10", high: 78, mid: 58, low: 42 },
  { label: "W-09", high: 96, mid: 78, low: 60 },
  { label: "W-08", high: 100, mid: 82, low: 66 },
  { label: "W-07", high: 88, mid: 70, low: 54 },
  { label: "W-06", high: 102, mid: 84, low: 68 },
  { label: "W-05", high: 116, mid: 96, low: 78 },
  { label: "this", high: 132, mid: 112, low: 94 },
];

export default function ForecastPane() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_minmax(0,1fr)] lg:items-center">
        <div className="rounded-2xl border border-rule-strong bg-bg-2 p-6 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.30)]">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">Forecast · 9-week view</div>
            <span className="rounded bg-emerald/15 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-2">on plan +14%</span>
          </div>

          <div className="mt-6 grid grid-cols-9 items-end gap-3 h-44">
            {BARS.map((b, i) => (
              <div key={i} className="flex h-full flex-col items-center justify-end gap-1">
                <div className="relative w-full max-w-[28px] flex flex-col-reverse">
                  <span className="bar-up rounded-sm bg-blue/30" style={{ height: `${b.low * 0.7}%`, animationDelay: `${i * 80}ms` }} />
                  <span className="bar-up rounded-sm bg-violet/40" style={{ height: `${(b.mid - b.low) * 0.7}%`, animationDelay: `${i * 80 + 80}ms` }} />
                  <span className="bar-up rounded-sm bg-emerald/60" style={{ height: `${(b.high - b.mid) * 0.7}%`, animationDelay: `${i * 80 + 160}ms` }} />
                </div>
                <span className={`font-mono text-[9.5px] uppercase tracking-[0.16em] ${i === BARS.length - 1 ? "text-emerald-2" : "text-ink-dim"}`}>
                  {b.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-rule pt-5 text-[12px]">
            {[
              ["LOW", "$612K", "blue"],
              ["MID", "$842K", "violet"],
              ["HIGH", "$1.04M", "emerald"],
            ].map(([k, v, c]) => (
              <div key={k}>
                <div className={`font-mono text-[10px] uppercase tracking-[0.18em] ${c === "blue" ? "text-blue-2" : c === "violet" ? "text-violet-2" : "text-emerald-2"}`}>
                  {k}
                </div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[20px] font-bold leading-none">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// 03 · forecast</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
            Honest forecasts.{" "}
            <span className="bg-gradient-to-r from-emerald-2 to-blue-2 bg-clip-text text-transparent">No ghost numbers.</span>
          </h2>
          <p className="mt-5 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
            Ranges, not single numbers. Updated weekly from real signals — engagement, talk-tracks, deal age, prior conversion. The board likes them. So do you.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              ["Confidence ranges", "low / mid / high — backed by signals you can drill into"],
              ["Coach mode for managers", "see where deals stall, before they slip"],
              ["Slack + Notion sync", "weekly forecast emailed and embedded"],
              ["Reliable goal-line", "monthly target hit-rate above 87% across 412 teams"],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-md bg-emerald/15 text-emerald-2 font-mono text-[12px]">✓</span>
                <div>
                  <div className="text-[14px] font-semibold">{t}</div>
                  <div className="text-[12.5px] text-ink-muted">{b}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
