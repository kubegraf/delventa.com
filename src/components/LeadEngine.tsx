interface Lead { co: string; sig: string; score: number; act: string }

const LEADS: Lead[] = [
  { co: "Lumin Co", sig: "Visited /pricing 3× · downloaded ROI doc", score: 92, act: "auto-sequenced · 2h" },
  { co: "Brightside", sig: "CEO replied to nudge · 'tell me more'", score: 88, act: "draft sent · 18m" },
  { co: "Acme Inc", sig: "Hiring 6 reps · Series B announced", score: 84, act: "Riya assigned · 4h" },
  { co: "Northwing", sig: "Booking link clicked · no booking", score: 76, act: "follow-up · today 5pm" },
  { co: "Vega Labs", sig: "Demo no-show · came back via search", score: 72, act: "rebook · tomorrow" },
];

export default function LeadEngine() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,1.4fr)] lg:items-start">
        <div className="lg:sticky lg:top-20">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-2">// 01 · lead engine</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
            The leads find{" "}
            <span className="bg-gradient-to-r from-blue-2 to-violet-2 bg-clip-text text-transparent">themselves.</span>
          </h2>
          <p className="mt-5 max-w-prose text-[15.5px] leading-relaxed text-ink-muted">
            DelVenta scans your inbox, your website, your CRM, your LinkedIn — and surfaces the right leads with a confidence score. The bottom of your funnel fills itself.
          </p>
          <ul className="mt-7 space-y-3 text-[14px]">
            {[
              ["Inbox signals", "form fills, email replies, calendar visits"],
              ["Web signals", "pricing visits, ROI calc, competitor switches"],
              ["External signals", "hires, raises, competitor outages, news"],
              ["Outbound assist", "drafts personalised; you approve, then ship"],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-3 rounded-xl border border-rule bg-bg-2 p-3.5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-md bg-blue/15 text-blue-2 font-mono">●</span>
                <div>
                  <div className="text-[14px] font-semibold">{t}</div>
                  <div className="text-[12.5px] text-ink-muted">{b}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-rule-strong bg-bg-2">
          <div className="flex items-center justify-between border-b border-rule px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span>Hot leads · live</span>
            <span className="rounded bg-blue/15 px-2 py-0.5 font-semibold text-blue-2">184 sourced · this week</span>
          </div>
          <ul className="divide-y divide-rule">
            {LEADS.map((l) => (
              <li key={l.co} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 px-5 py-4">
                <div>
                  <div className="text-[14px] font-semibold">{l.co}</div>
                  <div className="mt-0.5 text-[12.5px] text-ink-muted">{l.sig}</div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">SCORE</div>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="h-1 w-16 rounded-full bg-bg-3 overflow-hidden">
                      <span className="block h-full bg-gradient-to-r from-blue to-violet" style={{ width: `${l.score}%` }} />
                    </span>
                    <span className="font-mono text-[12px] text-blue-2">{l.score}</span>
                  </div>
                </div>
                <button className="rounded-md border border-rule-strong bg-bg-3 px-3 py-1.5 text-[11px] font-mono text-ink-muted hover:bg-bg-4 hover:text-ink">
                  {l.act}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
