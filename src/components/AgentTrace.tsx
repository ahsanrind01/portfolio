/** Stylised view of Prospera's live agent-trace feed. Illustrative values, no real lead data. */
const ROWS: { agent: string; msg: string; tone?: 'warn' | 'ok' }[] = [
  { agent: 'Finder', msg: 'Maps + web search · 12 candidates · 3 merged' },
  { agent: 'Enrichment', msg: 'Crawled site · desktop & mobile screenshots' },
  { agent: 'Signals', msg: 'Money gate passed · pain: slow mobile site' },
  { agent: 'Scoring', msg: '71 / 100 across 7 dimensions' },
  { agent: 'Arbiter', msg: 'Blind score 64 · gap > 4 flagged', tone: 'warn' },
  { agent: 'Drafting', msg: 'Outreach drafted from verified evidence' },
  { agent: 'Human gate', msg: 'Waiting for operator approval', tone: 'ok' },
];

export default function AgentTrace({ compact = false }: { compact?: boolean }) {
  const rows = compact ? ROWS.slice(0, 6) : ROWS;
  return (
    <figure className="w-full min-w-0 max-w-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0f] text-[12.5px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-[12px] font-medium text-white/80">Agent activity</span>
        <span className="font-mono text-[11px] text-white/50">run · illustrative</span>
      </div>
      <ol className="divide-y divide-white/5">
        {rows.map((r) => (
          <li key={r.agent} className="flex items-center gap-3 px-4 py-2">
            <span
              className={`w-[86px] shrink-0 rounded-md px-2 py-0.5 text-center font-mono text-[10.5px] ring-1 ${
                r.tone === 'warn'
                  ? 'bg-accent/10 text-accent ring-accent/30'
                  : r.tone === 'ok'
                    ? 'bg-white/10 text-white ring-white/20'
                    : 'bg-white/[0.04] text-white/70 ring-white/10'
              }`}
            >
              {r.agent}
            </span>
            <span className="min-w-0 truncate text-white/75">{r.msg}</span>
          </li>
        ))}
      </ol>
      <figcaption className={`border-t border-white/10 px-4 py-2.5 text-[11px] text-white/60 ${compact ? 'hidden' : ''}`}>
        Modelled on Prospera’s live trace feed · values are illustrative
      </figcaption>
    </figure>
  );
}
