import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { usePrefersReducedMotion } from '../lib/hooks';
import type { ProjectSlug } from '../data/projects';
import { ArrowRight } from './Icons';

/*
  "How a request moves" — one simplified path through each project.
  Steps light up in order and the log narrates them. Tabs switch system.
*/

interface Flow {
  slug: ProjectSlug;
  name: string;
  label: string;
  steps: { title: string; sub: string; log: string }[];
}

const FLOWS: Flow[] = [
  {
    slug: 'prospera',
    name: 'Prospera',
    label: 'AI agents',
    steps: [
      { title: 'Finder', sub: 'maps + web search', log: 'finder      → 12 candidates, 3 duplicates merged' },
      { title: 'Enrichment', sub: 'crawl + screenshots', log: 'enrichment  → desktop & mobile audit captured' },
      { title: 'Scoring', sub: '7-dimension rubric', log: 'scoring     → 71 / 100' },
      { title: 'Blind arbiter', sub: 'independent second score', log: 'arbiter     → 64 / 100 · gap flagged for review' },
      { title: 'Human approval', sub: 'nothing sends without it', log: 'human_gate  → awaiting operator approval' },
    ],
  },
  {
    slug: 'cortex',
    name: 'Cortex',
    label: 'RAG',
    steps: [
      { title: 'Question', sub: 'with chat history', log: 'chat        → "what about its consumer?"' },
      { title: 'Condense', sub: 'standalone query', log: 'condense    → "how does the wallet consume trades?"' },
      { title: 'Hybrid search', sub: 'pgvector + full-text', log: 'retrieve    → dense 20 · lexical 20' },
      { title: 'Rank fusion', sub: 'RRF', log: 'rrf         → top 5 chunks' },
      { title: 'Cited answer', sub: 'file + line range', log: 'answer      → streamed · 3 citations · #L24-L68' },
    ],
  },
  {
    slug: 'nexustrade',
    name: 'NexusTrade',
    label: 'Microservices',
    steps: [
      { title: 'API gateway', sub: 'JWT verified once', log: 'gateway     → POST /orders · user verified' },
      { title: 'Order service', sub: 'funds reserved', log: 'orders      → 0.5 BTC reserved · available → locked' },
      { title: 'Kafka', sub: 'pending-orders', log: 'kafka       → pending-orders · partition 2' },
      { title: 'Matching engine', sub: 'price-time priority', log: 'matching    → 2 fills across 2 price levels' },
      { title: 'Wallet + ledger', sub: 'idempotent settle', log: 'wallet      → settled once · SET NX claimed' },
    ],
  },
  {
    slug: 'planora',
    name: 'Planora',
    label: 'Full-stack',
    steps: [
      { title: 'Mobile app', sub: 'customer role', log: 'app         → book "Haircut" · Fri 15:30' },
      { title: 'Booking API', sub: 'hours + overlap check', log: 'bookings    → inside hours · no overlap' },
      { title: 'Stripe', sub: 'PaymentIntent', log: 'payments    → intent confirmed' },
      { title: 'Event bus', sub: 'bookingCreated', log: 'events      → bookingCreated emitted' },
      { title: 'Notify', sub: 'email · push · socket', log: 'notify      → email + push sent off the request path' },
    ],
  },
  {
    slug: 'homeledger',
    name: 'Homeledger',
    label: 'Mobile',
    steps: [
      { title: 'Screen', sub: 'Export PDF', log: 'ui          → tap "Export portfolio"' },
      { title: 'canUse()', sub: 'one policy function', log: 'policy      → canUse(exportPdf, entitlement, now)' },
      { title: 'Entitlement', sub: '7-day offline grace', log: 'entitlement → paid · verified 2 days ago' },
      { title: 'SQLite', sub: 'scoped by child', log: 'drift       → 46 logs for child #2' },
      { title: 'PDF', sub: 'generated on device', log: 'export      → portfolio.pdf · nothing uploaded' },
    ],
  },
];

const STEP_MS = 1100;

export default function SystemsDemo() {
  const reduced = usePrefersReducedMotion();
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const flow = FLOWS[tab];
  const shown = reduced ? flow.steps.length : step;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;
    const t = window.setTimeout(() => {
      if (step < flow.steps.length + 2) setStep(step + 1);
      else if (auto) {
        setTab((tab + 1) % FLOWS.length);
        setStep(0);
      } else setStep(0);
    }, step === 0 ? 400 : STEP_MS);
    return () => window.clearTimeout(t);
  }, [step, tab, auto, reduced, inView, flow.steps.length]);

  const choose = (i: number) => {
    setAuto(false);
    setTab(i);
    setStep(0);
  };

  return (
    <div ref={ref} className="card overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-raised ring-1 ring-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised ring-1 ring-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-raised ring-1 ring-line" />
        </div>
        <span className="font-mono text-[11.5px] text-dim">how a request moves · illustrative</span>
      </div>

      <div role="tablist" aria-label="Projects" className="flex gap-1 overflow-x-auto border-b border-line px-2 py-2">
        {FLOWS.map((f, i) => (
          <button
            key={f.slug}
            role="tab"
            type="button"
            aria-selected={i === tab}
            onClick={() => choose(i)}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-[13px] transition-colors ${
              i === tab ? 'bg-raised text-fg ring-1 ring-line' : 'text-muted hover:text-fg'
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" aria-label={`${flow.name} request flow`} className="grid sm:grid-cols-[1fr_1.05fr]">
        <ol className="relative px-4 py-4 sm:px-5 sm:py-5">
          <span aria-hidden className="absolute bottom-9 left-[29px] top-9 w-px bg-line sm:left-[33px]" />
          {flow.steps.map((s, i) => {
            const done = i < shown;
            const current = !reduced && i === shown - 1;
            return (
              <li key={s.title} className="relative flex items-center gap-3.5 py-[7px]">
                <span
                  aria-hidden
                  className={`relative z-10 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    done ? 'border-accent bg-accent/15' : 'border-line bg-surface'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${done ? 'bg-accent' : 'bg-line'}`} />
                </span>
                <span
                  className={`min-w-0 flex-1 rounded-lg border px-3 py-2 transition-[border-color,background-color] duration-300 ${
                    current ? 'border-accent/50 bg-accent/[0.07]' : done ? 'border-line bg-raised/60' : 'border-line/60 bg-transparent'
                  }`}
                >
                  <span className={`block text-[14px] font-medium leading-tight ${done ? 'text-fg' : 'text-muted'}`}>{s.title}</span>
                  <span className="block font-mono text-[11px] leading-snug text-dim">{s.sub}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-col border-t border-line bg-bg/60 sm:border-l sm:border-t-0">
          <div className="flex-1 px-4 py-4 font-mono text-[11.5px] leading-[1.75]" aria-hidden>
            <p className="text-dim">$ trace {flow.slug}</p>
            {flow.steps.slice(0, shown).map((s, i) => {
              const [who, what] = s.log.split('→').map((x) => x.trim());
              return (
                <p key={s.log} className={`mt-1.5 break-words ${i < shown - 1 ? 'max-sm:hidden' : ''}`}>
                  <span className="text-accent">{who}</span>
                  <span className="block pl-3 text-muted">{what}</span>
                </p>
              );
            })}
            {shown >= flow.steps.length && <p className="text-fg">done.</p>}
          </div>
          <Link
            to={`/work/${flow.slug}`}
            className="flex items-center justify-between border-t border-line px-4 py-3 text-[13.5px] text-muted transition-colors hover:text-fg"
          >
            <span>
              <span className="text-fg">{flow.name}</span> · {flow.label} case study
            </span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
