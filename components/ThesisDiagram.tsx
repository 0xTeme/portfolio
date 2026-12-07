export default function ThesisDiagram() {
  const stages = [
    { id: '01', label: 'TELEMETRY', sub: 'Syslog / Auth / Net' },
    { id: '02', label: 'CORRELATION', sub: 'Temporal & Rule Engine' },
    { id: '03', label: 'ENTITY GRAPH', sub: 'Host · IP · Process' },
    { id: '04', label: 'AI TRIAGE', sub: 'Context & Summary' },
  ];

  return (
    <div className="mt-4 border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between text-xs tracking-[0.12em] uppercase text-[var(--text-muted)] mb-3">
        <span>ARCHITECTURE // PIPELINE</span>
        <span className="text-[var(--amber)]">PROPOSED DESIGN</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
        {stages.map((stage, idx) => (
          <div key={stage.id} className="relative flex items-center">
            <div className="w-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
              <div className="flex items-center justify-between text-[11px] text-[var(--accent)] mb-1">
                <span>{stage.id}</span>
                {idx < stages.length - 1 && (
                  <span className="hidden sm:inline text-[var(--text-muted)]">→</span>
                )}
              </div>
              <p className="text-xs font-semibold text-[var(--text)] tracking-wide">
                {stage.label}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1 leading-snug">
                {stage.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
