interface Deal { co: string; amt: string; rep: string; act: string; tone?: "warm" | "hot" | "new" }

interface Column { name: string; tag: string; total: string; deals: Deal[]; tone: string }

const COLUMNS: Column[] = [
  { name: "Lead", tag: "184 deals", total: "$3.2M", tone: "from-blue/20 to-blue/0", deals: [
    { co: "Lumin Co", amt: "$8,200", rep: "AI-sourced", act: "yesterday", tone: "new" },
    { co: "Brightside", amt: "$24,000", rep: "Inbound", act: "2h ago", tone: "new" },
    { co: "Acme Inc", amt: "$12,400", rep: "Referral", act: "3h ago" },
  ]},
  { name: "Discovery", tag: "62 deals", total: "$1.8M", tone: "from-violet/20 to-violet/0", deals: [
    { co: "Northwing", amt: "$48,000", rep: "Riya", act: "Today · call", tone: "warm" },
    { co: "Vega Labs", amt: "$22,000", rep: "Tom", act: "Tomorrow · demo" },
  ]},
  { name: "Demo", tag: "31 deals", total: "$1.4M", tone: "from-amber/15 to-amber/0", deals: [
    { co: "Polaris Health", amt: "$96,000", rep: "Reza", act: "Today · 4pm", tone: "warm" },
    { co: "Atlas Hub", amt: "$36,000", rep: "Riya", act: "Wed · sent deck" },
  ]},
  { name: "Proposal", tag: "18 deals", total: "$2.1M", tone: "from-rose/15 to-rose/0", deals: [
    { co: "Cascadia AI", amt: "$240,000", rep: "Reza", act: "Sent · 2d", tone: "hot" },
    { co: "Meridian", amt: "$140,000", rep: "Tom", act: "Counter · today", tone: "hot" },
  ]},
  { name: "Won", tag: "12 this wk", total: "$612K", tone: "from-emerald/20 to-emerald/0", deals: [
    { co: "Aquila", amt: "$72,000", rep: "Riya", act: "Today · ✓" },
    { co: "Lateral Inc", amt: "$48,000", rep: "Tom", act: "Mon · ✓" },
  ]},
];

const TONE_BORDER: Record<string, string> = {
  new: "border-l-blue",
  warm: "border-l-amber",
  hot: "border-l-rose",
};

export default function KanbanHero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 fine-grid">
        <div className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-blue/15 blur-[140px]" />
        <div className="absolute -bottom-32 right-1/4 h-[480px] w-[480px] rounded-full bg-violet/15 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-bg-2 px-3.5 py-1 text-[12px] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald pulse-blue" />
            Closing 2,400 deals/day · with the boring parts removed
          </span>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="mt-7 text-[44px] font-extrabold leading-[1.0] tracking-[-0.02em] text-balance sm:text-[64px] lg:text-[78px]">
            Sell more.{" "}
            <span className="bg-gradient-to-r from-blue-2 via-violet to-rose-2 bg-clip-text text-transparent">Chase nothing.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[16.5px] leading-relaxed text-ink-muted">
            DelVenta is the Growth OS for small business sales. Leads sourced. Follow-ups sent. Pipeline updated. Forecasts honest. The whole funnel, in one screen.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-blue to-violet px-5 py-3 text-[14px] font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.40)] hover:from-blue-2 hover:to-violet-2">
              Start free for 14 days
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-2 px-5 py-3 text-[14px] font-medium hover:bg-bg-3">
              Tour the pipeline →
            </a>
          </div>
        </div>

        {/* Kanban board */}
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-rule-strong bg-bg-2 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.40)]">
          <div className="flex items-center justify-between border-b border-rule px-5 py-3">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              <span>Pipeline · all reps</span>
              <span className="rounded bg-emerald/15 px-2 py-0.5 font-semibold text-emerald">+24% MoM</span>
              <span className="hidden text-ink-dim sm:inline">· $9.1M open · 307 deals</span>
            </div>
            <div className="flex gap-2 font-mono text-[10.5px] text-ink-dim">
              <span>auto-sourced 184 leads · this week</span>
            </div>
          </div>

          <div className="overflow-x-auto p-4">
            <div className="grid min-w-[1100px] grid-cols-5 gap-3">
              {COLUMNS.map((col, ci) => (
                <article key={col.name} className={`rounded-xl border border-rule bg-gradient-to-b ${col.tone} bg-bg-3 p-3`}>
                  <div className="flex items-baseline justify-between">
                    <h3 style={{ fontFamily: "var(--font-display)" }} className="text-[14px] font-bold tracking-tight">
                      {col.name}
                    </h3>
                    <span className="font-mono text-[10.5px] text-ink-muted">{col.tag}</span>
                  </div>
                  <div className="mt-1 font-mono text-[12px] font-semibold text-ink">{col.total}</div>

                  <ul className="mt-3 space-y-2">
                    {col.deals.map((d, di) => (
                      <li
                        key={d.co}
                        className={`drift-deal rounded-md border-l-2 ${TONE_BORDER[d.tone || ""] || "border-l-rule"} bg-bg-2 p-2.5 text-[12px] shadow-[0_8px_18px_-12px_rgba(0,0,0,0.6)]`}
                        style={{ animationDelay: `${(ci * 0.4 + di * 0.2)}s` }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-ink">{d.co}</span>
                          {d.tone === "hot" && <span className="font-mono text-[10px] text-rose-2">🔥</span>}
                          {d.tone === "warm" && <span className="font-mono text-[10px] text-amber">●</span>}
                          {d.tone === "new" && <span className="font-mono text-[10px] text-blue-2">●</span>}
                        </div>
                        <div className="mt-0.5 font-mono text-emerald-2">{d.amt}</div>
                        <div className="mt-1 flex items-center justify-between text-[10.5px] text-ink-dim">
                          <span>{d.rep}</span>
                          <span>{d.act}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-2 w-full rounded-md border border-dashed border-rule-stronger bg-transparent py-1.5 text-[11px] text-ink-dim hover:bg-bg">
                    + add deal
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
