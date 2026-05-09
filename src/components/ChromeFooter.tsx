const COLS = [
  { t: "Pipeline", l: ["Leads", "Deals", "Stages", "Coach mode"] },
  { t: "Sequences", l: ["Templates", "AI drafting", "Cadences", "Inbox sync"] },
  { t: "Integrations", l: ["Salesforce", "HubSpot", "Slack", "Notion", "Calendar"] },
  { t: "Company", l: ["About", "Customers", "Press", "Careers", "Blog"] },
  { t: "Legal", l: ["Terms", "Privacy", "DPA", "Trust"] },
];

export default function ChromeFooter() {
  return (
    <footer className="border-t border-rule bg-bg-2/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(5,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-blue to-violet">
              <span style={{ fontFamily: "var(--font-display)" }} className="text-[16px] font-bold text-white">D</span>
            </span>
            <span style={{ fontFamily: "var(--font-display)" }} className="text-[18px] font-bold tracking-tight">DelVenta</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-muted">
            The Growth OS for small business sales. Pipeline as a service.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
            <ul className="mt-3 space-y-2">
              {c.l.map((x) => <li key={x}><a href="#" className="text-[13px] text-ink-muted hover:text-ink">{x}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-rule px-5 py-5 text-center font-mono text-[11px] text-ink-dim sm:px-8">
        © {new Date().getFullYear()} DelVenta · San Francisco · Madrid · São Paulo · v1.0
      </div>
    </footer>
  );
}
