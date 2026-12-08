const ROWS = [
  ['forex-01', '50%', 'MEDIUM', '1079'],
  ['forex-02', '67%', 'LOW', '1033'],
  ['forex-03', '100%', 'MEDIUM', '1248'],
  ['nexus-01', '50%', 'LOW', '881'],
  ['nexus-02', '100%', 'LOW', '1571'],
];

/** A real run of Cortex's evaluation harness, as published in the repository README. */
export default function EvalCard({ compact = false }: { compact?: boolean }) {
  return (
    <figure className="w-full min-w-0 max-w-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0f] font-mono text-[12px] text-[#d9d6cf] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-[11px] text-white/60">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2">server — npm run eval</span>
      </div>
      <div className="overflow-x-auto px-4 py-4">
        <p className="text-white/60">Executing 6 evaluation queries across 2 test suites…</p>
        <table className="mt-3 w-full min-w-[380px] border-collapse text-left">
          <caption className="sr-only">Cortex retrieval benchmark results</caption>
          <thead>
            <tr className="text-white/60">
              <th scope="col" className="py-1 pr-4 font-normal">ID</th>
              <th scope="col" className="py-1 pr-4 font-normal">Recall@5</th>
              <th scope="col" className="py-1 pr-4 font-normal">KW match</th>
              <th scope="col" className="py-1 pr-4 font-normal">Confidence</th>
              <th scope="col" className="py-1 text-right font-normal">Latency</th>
            </tr>
          </thead>
          <tbody>
            {(compact ? ROWS.slice(0, 4) : ROWS).map(([id, kw, conf, ms]) => (
              <tr key={id} className="border-t border-white/5">
                <td className="py-1.5 pr-4">{id}</td>
                <td className="py-1.5 pr-4 text-[#7fd1a0]">PASS</td>
                <td className="py-1.5 pr-4">{kw}</td>
                <td className="py-1.5 pr-4 text-white/60">{conf}</td>
                <td className="py-1.5 text-right tabular-nums">{ms}ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className={`border-t border-white/10 px-4 py-2.5 text-[11px] text-white/60 ${compact ? 'hidden' : ''}`}>
        Sample run from the repository README · golden datasets: forex-academy, nexus-trade
      </figcaption>
    </figure>
  );
}
