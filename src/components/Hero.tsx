export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] animate-drift" />
        <div className="absolute right-[-12%] top-1/3 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px] animate-float-slow" />
        <div className="absolute inset-0 grain opacity-[0.04]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-medium text-ink-muted backdrop-blur-md">
          <span className="relative grid h-2 w-2 place-items-center"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-bright opacity-60" /><span className="relative h-2 w-2 rounded-full bg-brand-bright" /></span>
          Now closing 2,400 deals/day
        </div>
        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[64px] md:text-[78px]">
          Sell more. Chase less.<br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-brand-bright via-brand to-accent bg-clip-text text-transparent">Grow weekly.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">
          DelVenta is the AI Growth OS for small business sales. Leads, follow-ups, deals, and revenue — on autopilot. Designed for founders, not enterprises.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#cta" className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-medium text-white shadow-xl shadow-brand/30 transition-transform hover:scale-[1.02]">Start free for 14 days
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3.5 text-[15px] font-medium text-ink hover:border-brand/60">Watch a demo</a>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-ink-dim">
          <Trust label="Free 14-day trial" /><Trust label="No credit card" /><Trust label="Connect in 3 min" /><Trust label="Cancel any time" />
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <div className="relative rounded-2xl border border-border-strong bg-bg-elev/70 p-2 backdrop-blur-xl shadow-2xl shadow-brand/10">
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-accent/10 blur-xl" />
          <div className="rounded-xl border border-border bg-bg-soft p-6 sm:p-8">
            <div className="flex items-center gap-2 pb-5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-[11px] text-ink-dim">delventa · pipeline</span>
              <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">+24% MoM</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat tone="brand" k="NEW LEADS · WK" v="148" />
              <Stat tone="accent" k="MEETINGS BOOKED" v="38" />
              <Stat tone="emerald" k="REVENUE · WK" v="$48,200" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Wide title="Today's auto-actions" rows={["Sent 24 follow-ups · personalised", "Booked 6 meetings via 1-link", "Forecast updated · +$8.2K"]} />
              <Wide title="Hot deals · this week" rows={["Acme Corp · $12K · day 3 · warm", "Lumin Co · $4.8K · day 7 · hot", "Brightside · $24K · day 1 · new"]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust({ label }: { label: string }) {
  return (<span className="inline-flex items-center gap-1.5"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="rgb(139,92,246)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{label}</span>);
}

function Stat({ tone, k, v }: { tone: "brand" | "accent" | "emerald"; k: string; v: string }) {
  const t = tone === "brand" ? "from-brand/15 to-brand/0 ring-brand/30" : tone === "accent" ? "from-accent/15 to-accent/0 ring-accent/30" : "from-emerald-500/10 to-emerald-500/0 ring-emerald-500/30";
  return (
    <div className={`rounded-xl bg-gradient-to-br ${t} ring-1 ring-inset p-4`}>
      <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{k}</div>
      <div className="mt-1.5 text-[22px] font-semibold tracking-tight text-ink">{v}</div>
    </div>
  );
}

function Wide({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{title}</div>
      <ul className="mt-3 space-y-2">{rows.map((r) => (<li key={r} className="flex items-center gap-2.5 text-[13.5px] text-ink-muted"><span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />{r}</li>))}</ul>
    </div>
  );
}
