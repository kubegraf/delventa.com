interface Plan { name: string; price: string; sub: string; lines: string[]; cta: string; star?: boolean }

const PLANS: Plan[] = [
  { name: "Free trial", price: "$0", sub: "14 days · no card", lines: ["All Pro features", "100 contacts", "Email support"], cta: "Start trial" },
  { name: "Pro", price: "$49", sub: "/ user / month", lines: ["AI lead engine", "Auto follow-ups", "Calendar booking", "Pipeline + forecasts", "1,500 contacts/user"], cta: "Choose Pro", star: true },
  { name: "Team", price: "$149", sub: "/ user / month", lines: ["Everything in Pro", "Coach mode", "Shared playbooks", "SSO + SCIM", "Priority support"], cta: "Choose Team" },
  { name: "Business", price: "$399", sub: "/ user / month", lines: ["Everything in Team", "Multi-tenant safe", "White-label reports", "Dedicated success", "Custom integrations"], cta: "Talk to sales" },
];

export default function PlanGrid() {
  return (
    <section id="cta" className="relative border-y border-rule bg-bg-2/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-2">// pricing</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
            Pay for revenue,{" "}
            <span className="bg-gradient-to-r from-blue-2 to-violet-2 bg-clip-text text-transparent">not for seats.</span>
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.name} className={`relative overflow-hidden rounded-xl border p-6 ${p.star ? "border-blue bg-bg shadow-[0_30px_60px_-20px_rgba(59,130,246,0.30)]" : "border-rule bg-bg"}`}>
              {p.star && (<span className="absolute right-5 top-5 rounded-sm bg-blue/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-2">Most chosen</span>)}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{p.name}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[36px] font-extrabold tracking-[-0.02em]">{p.price}</span>
                <span className="text-[12.5px] text-ink-muted">{p.sub}</span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {p.lines.map((l) => (
                  <li key={l} className="flex items-start gap-2 text-[13px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-none text-blue-2"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {l}
                  </li>
                ))}
              </ul>
              <a href="#cta" className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-md py-2.5 text-[13px] font-semibold ${p.star ? "bg-gradient-to-r from-blue to-violet text-white hover:from-blue-2 hover:to-violet-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
                {p.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
