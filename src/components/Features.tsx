type Icon = "ai" | "follow" | "pipe" | "cal" | "email" | "forecast";
const FEATURES: { icon: Icon; title: string; body: string }[] = [
  { icon: "ai", title: "AI lead engine", body: "Surfaces the right leads from your inbox, LinkedIn, web visits — ranked by closeability." },
  { icon: "follow", title: "Follow-up automation", body: "Personalised follow-ups that sound human, sent at the right time, in the right channel." },
  { icon: "pipe", title: "Pipeline insights", body: "See where deals stall. DelVenta nudges you with the next best action — no guesswork." },
  { icon: "cal", title: "Calendar booking", body: "One link replaces back-and-forth. Smart slots, time-zone aware, confirmation auto-sent." },
  { icon: "email", title: "Email sequences", body: "Multi-step cadences that pause, resume and adapt to engagement. Built-in deliverability." },
  { icon: "forecast", title: "Revenue forecasting", body: "Honest forecasts based on real signals, not vibes. Update weekly, present anytime." },
];
export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-brand-bright">What it does</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Six surfaces. One revenue engine.</h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-7 transition-all hover:border-brand/40 hover:bg-bg-elev">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-bright ring-1 ring-inset ring-brand/30"><Ico name={f.icon} /></div>
              <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Ico({ name }: { name: Icon }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "ai": return (<svg {...p}><path d="M12 2v4M12 18v4M4 12H2M22 12h-2M5 5l2 2M17 17l2 2" /><circle cx="12" cy="12" r="4" /></svg>);
    case "follow": return (<svg {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>);
    case "pipe": return (<svg {...p}><path d="M3 17l6-6 4 4 8-8" /><path d="M17 7h4v4" /></svg>);
    case "cal": return (<svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /><circle cx="12" cy="15" r="2" /></svg>);
    case "email": return (<svg {...p}><path d="M3 7l9 6 9-6M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7" /></svg>);
    case "forecast": return (<svg {...p}><path d="M3 18l6-6 4 4 8-8" /><path d="M14 8h7v7" /></svg>);
  }
}
