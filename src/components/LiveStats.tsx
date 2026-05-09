const STATS = [
  { v: "+24%", k: "Avg revenue lift · 90 days", c: "text-emerald-2" },
  { v: "3.6×", k: "Faster follow-ups", c: "text-blue-2" },
  { v: "97%", k: "Inbound leads contacted", c: "text-violet-2" },
  { v: "12 min", k: "To set up", c: "text-amber" },
];

export default function LiveStats() {
  return (
    <section className="border-y border-rule bg-bg-2/40 py-9">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-4 px-5 sm:px-8">
        {STATS.map((s) => (
          <div key={s.k} className="flex items-baseline gap-3">
            <span style={{ fontFamily: "var(--font-display)" }} className={`text-[28px] font-extrabold leading-none ${s.c}`}>{s.v}</span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{s.k}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
