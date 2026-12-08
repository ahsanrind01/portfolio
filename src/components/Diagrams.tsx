import type { ReactNode } from 'react';

/*
  Architecture diagrams drawn in HTML so text stays sharp, selectable and
  readable at any width. Each lane reads left→right on desktop and
  top→bottom on mobile.
*/

type Tone = 'neutral' | 'store' | 'model' | 'accent';

const toneClass: Record<Tone, string> = {
  neutral: 'border-line bg-raised',
  store: 'border-[#2b4a6b] bg-[#122033]',
  model: 'border-[#43386b] bg-[#1b1730]',
  accent: 'border-accent/50 bg-accent/10',
};

function Node({ title, sub, tone = 'neutral' }: { title: string; sub?: string; tone?: Tone }) {
  return (
    <div className={`min-w-0 flex-1 rounded-lg border px-3 py-2.5 ${toneClass[tone]}`}>
      <p className="text-[14px] font-medium leading-snug text-fg">{title}</p>
      {sub && <p className="mt-0.5 font-mono text-[11px] leading-snug text-muted">{sub}</p>}
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden className="flex shrink-0 items-center justify-center text-dim md:px-1">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="rotate-90 md:rotate-0">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </div>
  );
}

function Lane({ label, children }: { label: string; children: ReactNode[] }) {
  return (
    <div>
      <p className="eyebrow mb-3">{label}</p>
      <ol className="flex flex-col gap-1 md:flex-row md:items-stretch">
        {children.map((child, i) => (
          <li key={i} className="flex flex-col md:flex-row md:items-stretch md:flex-1 min-w-0">
            {i > 0 && <Arrow />}
            <div className="flex flex-1">{child}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Frame({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <figure>
      <div className="card grid-bg space-y-8 p-5 sm:p-8">{children}</div>
      <figcaption className="mt-3 text-[14px] text-dim">{caption}</figcaption>
    </figure>
  );
}

export function CortexDiagram() {
  return (
    <Frame caption="Ingestion writes once per changed chunk. Every query runs dense and lexical search in the same PostgreSQL database, then fuses the rankings.">
      <Lane label="Ingestion">
        {[
          <Node key="a" title="Sources" sub="files · URLs · GitHub repos" />,
          <Node key="b" title="Code-aware chunker" sub="line ranges · headings" />,
          <Node key="c" title="SHA-256 dedup" sub="ON CONFLICT (project, hash)" tone="accent" />,
          <Node key="d" title="Local embedder" sub="MiniLM-L6 · 384-d · ONNX" tone="model" />,
          <Node key="e" title="PostgreSQL" sub="pgvector HNSW + tsvector GIN" tone="store" />,
        ]}
      </Lane>
      <div className="border-t border-line" />
      <Lane label="Query">
        {[
          <Node key="a" title="Question + history" sub="per-project conversation" />,
          <Node key="b" title="Condense" sub="standalone query (Groq)" tone="model" />,
          <Node key="c" title="Hybrid retrieval" sub="dense + full-text → RRF" tone="accent" />,
          <Node key="d" title="Grounded generation" sub="refineSearch tool · ≤2 rounds" tone="model" />,
          <Node key="e" title="SSE stream" sub="answer · citations · confidence" />,
        ]}
      </Lane>
    </Frame>
  );
}

export function HomeledgerDiagram() {
  return (
    <Frame caption="Screens never read subscription state. They ask the policy layer, which depends only on pure domain code.">
      <Lane label="Request for a feature">
        {[
          <Node key="a" title="Screens" sub="log · progress · samples · export" />,
          <Node key="b" title="canUse(feature, entitlement, now)" sub="single policy function" tone="accent" />,
          <Node key="c" title="Domain (pure Dart)" sub="isPaid · progress · rule resolver" tone="model" />,
        ]}
      </Lane>
      <div className="border-t border-line" />
      <Lane label="Data stays on the device">
        {[
          <Node key="a" title="Riverpod providers" sub="reactive state" />,
          <Node key="b" title="Repositories" sub="scoped by child id" />,
          <Node key="c" title="Drift · SQLite" sub="logs · children · rules · entitlement" tone="store" />,
          <Node key="d" title="Outputs" sub="PDF portfolio · zip backup" />,
        ]}
      </Lane>
    </Frame>
  );
}

export function ProsperaDiagram() {
  return (
    <Frame caption="Cheap, deterministic checks run first so the expensive agents only see leads worth researching. Nothing is sent until an operator approves it.">
      <Lane label="Research">
        {[
          <Node key="a" title="Finder" sub="Google Maps · web search · dedupe" />,
          <Node key="b" title="Enrichment" sub="crawl · screenshots · socials" tone="model" />,
          <Node key="c" title="Signal gates" sub="money · pain · evidence" tone="accent" />,
          <Node key="d" title="Buyer intelligence" sub="decision maker · timing" tone="model" />,
        ]}
      </Lane>
      <div className="border-t border-line" />
      <Lane label="Decide & act">
        {[
          <Node key="a" title="Scoring agent" sub="7-dimension rubric" tone="model" />,
          <Node key="b" title="Blind arbiter" sub="independent score · ceilings" tone="accent" />,
          <Node key="c" title="Offer · contact · draft" sub="evidence-grounded outreach" tone="model" />,
          <Node key="d" title="Human approval" sub="send route refuses otherwise" tone="accent" />,
          <Node key="e" title="PostgreSQL" sub="leads · traces · outcomes" tone="store" />,
        ]}
      </Lane>
    </Frame>
  );
}
