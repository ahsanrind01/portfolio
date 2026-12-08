import type { CSSProperties, ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { getProject, projects } from '../data/projects';
import { useMeta } from '../lib/hooks';
import ProjectMedia from '../components/ProjectMedia';
import { CortexDiagram, HomeledgerDiagram, ProsperaDiagram } from '../components/Diagrams';
import OrderBookDemo from '../components/OrderBookDemo';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, GitHub } from '../components/Icons';
import NotFound from './NotFound';

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '');
  return (
    <section aria-labelledby={id} className="py-12 sm:py-16">
      <p className="font-mono text-[12px] text-accent">{n}</p>
      <h2 id={id} className="mt-2 text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold tracking-[-0.025em]">{title}</h2>
      <div className="mt-7 min-w-0">{children}</div>
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const p = getProject(slug);

  useMeta(
    p ? `${p.name} — case study · Ehsan Ul Haq` : 'Not found · Ehsan Ul Haq',
    p ? p.seo : 'Page not found.',
    p ? `/work/${p.slug}` : '/',
  );

  if (!p) return <NotFound />;

  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <article>
      <header className="page pb-10 pt-8 sm:pt-12">
        <Link to="/#work" className="inline-flex items-center gap-2 rounded-lg py-1 text-[14px] text-muted hover:text-fg">
          <ArrowLeft size={15} /> All work
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-mono text-[12px] text-dim">
              <span className="text-accent">{p.index}</span> {p.kind} · {p.year}
            </p>
            <h1 className="mt-3 text-[clamp(2.8rem,7vw,4.6rem)] font-semibold leading-none tracking-[-0.05em]">{p.name}</h1>
            <p className="mt-5 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] leading-relaxed text-muted">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href={p.links.source} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <GitHub size={17} /> View source
              </a>
              {p.links.demo && (
                <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Live demo <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>

          <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line text-[14px] lg:col-span-5">
            <div className="bg-surface px-4 py-3">
              <dt className="text-dim">Role</dt>
              <dd className="mt-0.5">{p.role}</dd>
            </div>
            <div className="bg-surface px-4 py-3">
              <dt className="text-dim">Platform</dt>
              <dd className="mt-0.5">{p.platform}</dd>
            </div>
            <div className="bg-surface px-4 py-3">
              <dt className="text-dim">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => <li key={s} className="tag">{s}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="page">
        <ProjectMedia slug={p.slug} priority />

        <ul className="mt-5 grid grid-cols-3 gap-3 sm:gap-5">
          {p.facts.map((f) => (
            <li key={f.label} className="card px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">{f.value}</p>
              <p className="mt-2 text-[12.5px] leading-snug text-muted sm:text-[14px]">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="page mt-4 divide-y divide-line">
        <Section n={num()} title="The problem">
          <p className="max-w-[60ch] border-l-2 border-accent pl-5 text-[clamp(1.05rem,1.7vw,1.3rem)] leading-relaxed text-fg/90">{p.problem}</p>
        </Section>

        <Section n={num()} title="What I built">
          <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 text-[15.5px] leading-snug">
                <span className="mt-[2px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-bid/10 text-bid">
                  <Check size={13} />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section n={num()} title="Architecture">
          {p.architecture.kind === 'image' ? (
            <figure>
              <a
                href={p.architecture.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the architecture diagram full size"
                className="block overflow-hidden rounded-2xl border border-line bg-white p-3 sm:p-6"
              >
                <img
                  src={p.architecture.src}
                  alt={p.architecture.alt}
                  width={p.architecture.width}
                  height={p.architecture.height}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-auto w-full max-w-[860px]"
                />
              </a>
              <figcaption className="mt-3 text-[14px] text-dim">{p.architecture.caption} Tap to enlarge.</figcaption>
            </figure>
          ) : p.architecture.kind === 'cortex' ? (
            <CortexDiagram />
          ) : p.architecture.kind === 'prospera' ? (
            <ProsperaDiagram />
          ) : (
            <HomeledgerDiagram />
          )}
        </Section>

        {p.slug === 'nexustrade' && (
          <Section n={num()} title="Try the matching rules">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <OrderBookDemo />
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15.5px] leading-relaxed text-muted">
                  A small in-browser model of the engine’s rules: orders match by best price, then by arrival time, and a large order
                  fills across several price levels. Bots keep the book moving — send a market order and watch it walk the book.
                </p>
                <p className="mt-3 text-[13.5px] text-dim">Simulated in your browser. The real engine runs on Kafka and Redis.</p>
              </div>
            </div>
          </Section>
        )}

        <Section n={num()} title="Key decisions">
          <div className="grid gap-4 md:grid-cols-2">
            {p.decisions.map((dcs) => (
              <div key={dcs.title} className="card flex flex-col p-6">
                <h3 className="text-[16.5px] font-semibold leading-snug tracking-[-0.01em]">{dcs.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{dcs.why}</p>
                <p className="mt-auto pt-4 text-[13.5px] leading-snug text-dim">
                  <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">Trade-off</span>
                  {dcs.tradeoff}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section n={num()} title="Hard parts">
          <div className="space-y-3">
            {p.challenges.map((c, k) => (
              <details key={c.title} open={k === 0} className="card group/d overflow-hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="block text-[16.5px] font-semibold tracking-[-0.01em]">{c.title}</span>
                    <span className="mt-1 block text-[15px] text-muted">{c.problem}</span>
                  </span>
                  <span aria-hidden className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-transform group-open/d:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t border-line bg-raised/40 px-5 py-4 sm:px-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-bid">Solution</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{c.solution}</p>
                </div>
              </details>
            ))}
          </div>
        </Section>

        {p.screens && (
          <Section n={num()} title="Screens">
            <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-6">
              {p.screens.map((s, k) => (
                <li key={s.src} className="reveal w-[56vw] shrink-0 snap-start sm:w-auto" style={{ '--d': `${(k % 3) * 60}ms` } as CSSProperties}>
                  <figure>
                    <div className="overflow-hidden rounded-[1.25rem] border border-line bg-black p-1">
                      <img
                        src={s.src}
                        alt={`${p.name}: ${s.caption}`}
                        width={560}
                        height={1211}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-[1rem]"
                      />
                    </div>
                    <figcaption className="mt-2 text-[13px] text-dim">{s.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section n={num()} title="What I’d change next">
          <ul className="max-w-[64ch] space-y-2.5">
            {p.next.map((x) => (
              <li key={x} className="flex gap-3 text-[15.5px] leading-snug">
                <ArrowRight size={15} className="mt-[3px] shrink-0 text-dim" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <nav aria-label="Next case study" className="page pb-20 pt-6">
        <Link to={`/work/${next.slug}`} className="group card flex items-center justify-between gap-6 p-6 transition-colors hover:border-dim/70 sm:p-8">
          <div>
            <p className="font-mono text-[12px] text-dim">Next · {next.index}</p>
            <p className="mt-2 text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent">{next.name}</p>
            <p className="mt-1 text-muted">{next.tagline}</p>
          </div>
          <ArrowRight size={28} className="shrink-0 text-muted transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  );
}
