export default function AppNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-blue to-violet shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            <span style={{ fontFamily: "var(--font-display)" }} className="text-[15px] font-bold text-white">D</span>
          </span>
          <span style={{ fontFamily: "var(--font-display)" }} className="text-[16px] font-bold tracking-tight">DelVenta</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {["Pipeline", "Leads", "Sequences", "Forecast", "Pricing", "Customers"].map((l) => (
            <a key={l} href="#" className="rounded-md px-3 py-1.5 text-[13px] text-ink-muted hover:bg-bg-3 hover:text-ink">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-[13px] text-ink-muted hover:text-ink md:inline">Sign in</a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-blue to-violet px-4 py-1.5 text-[13px] font-semibold text-white shadow-[0_0_22px_rgba(59,130,246,0.40)] hover:from-blue-2 hover:to-violet-2">
            Start free →
          </a>
        </div>
      </div>
    </header>
  );
}
