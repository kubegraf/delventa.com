interface Step { day: string; type: string; subject: string; preview: string; tone: string; status: "sent" | "sched" | "wait" }

const STEPS: Step[] = [
  { day: "Day 0", type: "EMAIL", subject: "Quick note · DelVenta + your team", preview: "Hi {{first_name}}, saw {{trigger}} — thought of you because {{reason}}…", tone: "blue", status: "sent" },
  { day: "Day 2", type: "LINKEDIN", subject: "Connection note · personalised", preview: "Connecting after the {{event}} — would love to compare notes on {{topic}}…", tone: "violet", status: "sent" },
  { day: "Day 5", type: "EMAIL", subject: "Follow-up · resource attached", preview: "Sharing how {{similar_co}} got {{outcome}} in {{time}}. 1-pager attached…", tone: "blue", status: "sched" },
  { day: "Day 9", type: "CALL", subject: "Voicemail · short", preview: "Hi {{first_name}}, leaving a 30-sec note about {{value}}. No pressure to call back…", tone: "amber", status: "wait" },
  { day: "Day 14", type: "EMAIL", subject: "Last gentle touch · break-up", preview: "Closing the loop. If timing's not right, no worries — happy to revisit in {{quarter}}…", tone: "rose", status: "wait" },
];

const STATUS_COLOR: Record<Step["status"], string> = {
  sent: "bg-emerald/15 text-emerald-2 border-emerald/30",
  sched: "bg-blue/15 text-blue-2 border-blue/30",
  wait: "bg-rule-strong text-ink-muted border-rule-stronger",
};

export default function SequenceDeck() {
  return (
    <section className="relative border-y border-rule bg-bg-2/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_minmax(0,1fr)] md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-2">// 02 · sequences</span>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
              Five-touch cadences,{" "}
              <span className="bg-gradient-to-r from-violet-2 to-rose-2 bg-clip-text text-transparent">that sound like you.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            Drafted in your voice. Personalised with real signals. Paused when prospects engage. Resumed when they're back.
          </p>
        </div>

        <div className="overflow-x-auto">
          <ol className="grid min-w-[900px] grid-cols-5 gap-3">
            {STEPS.map((s, i) => (
              <li key={i} className="rounded-xl border border-rule bg-bg-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">{s.day}</span>
                  <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${STATUS_COLOR[s.status]}`}>
                    {s.status}
                  </span>
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-rule bg-bg-4 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${s.tone === "blue" ? "bg-blue-2" : s.tone === "violet" ? "bg-violet-2" : s.tone === "amber" ? "bg-amber" : "bg-rose-2"}`} />
                  {s.type}
                </div>
                <div className="mt-3 text-[13px] font-semibold leading-snug">{s.subject}</div>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-muted">{s.preview}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3">
          {[
            ["94%", "Reply detection"],
            ["3.6×", "Faster than templates"],
            ["0", "Spam complaints · last quarter"],
          ].map(([v, k]) => (
            <div key={k} className="rounded-xl border border-rule bg-bg-3 p-5">
              <div style={{ fontFamily: "var(--font-display)" }} className="text-[26px] font-extrabold leading-none">{v}</div>
              <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
