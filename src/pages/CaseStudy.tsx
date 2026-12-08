import type { CSSProperties, ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { getProject, projects } from '../data/projects';
import { useMeta } from '../lib/hooks';
import ProjectMedia from '../components/ProjectMedia';
import { CortexDiagram, HomeledgerDiagram } from '../components/Diagrams';
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHub } from '../components/Icons';
import NotFound from './NotFound';

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z]+/g, '-').replace(/(^-|-$)/g, '');
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-line py-14 sm:py-20 md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="font-mono text-[12px] text-accent">{n}</p>
        <h2 id={id} className="mt-2 text-[22px] font-medium leading-tight tracking-[-0.01em]">{title}</h2>
      </div>
      <div className="min-w-0 md:col-span-9">{children}</div>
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

  return (
    <article>
      {/* Intro */}
      <header className="page pb-12 pt-10 sm:pt-16">
        <Link to="/#work" className="inline-flex items-center gap-2 text-[14.5px] text-soft hover:text-ink">
          <ArrowLeft size={15} /> All work
        </Link>

        <p className="label mt-12 flex gap-3">
          <span className="text-accent">{p.index}</span>
          <span>{p.kind}</span>
          <span aria-hidden>·</span>
          <span>{p.year}</span>
        </p>
        <h1 className="display mt-5 text-[clamp(3.2rem,9vw,7.5rem)]">{p.name}</h1>
        <p className="mt-6 max-w-[46ch] font-serif text-[clamp(1.4rem,2.4vw,2rem)] leading-[1.2] text-soft">{p.summary}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={p.links.source} target="_blank" rel="noopener noreferrer" className="btn-solid">
            <GitHub /> View source
          </a>
          {p.links.demo && (
            <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Try the live demo <ArrowUpRight size={15} />
            </a>
          )}
        </div>

        <dl className="mt-14 grid gap-6 border-t border-line pt-6 text-[14.5px] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="label">Role</dt>
            <dd className="mt-1.5">{p.role}</dd>
          </div>
          <div>
            <dt className="label">Platform</dt>
            <dd className="mt-1.5">{p.platform}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="label">Stack</dt>
            <dd className="mt-1.5 text-soft">{p.stack.join(' · ')}</dd>
          </div>
        </dl>
      </header>

      <div className="page">
        <ProjectMedia slug={p.slug} priority />

        <ul className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {p.facts.map((f) => (
            <li key={f.label} className="bg-paper px-3 py-4 sm:px-6 sm:py-5">
              <p className="text-[1.7rem] sm:text-[2.4rem] font-medium leading-none tracking-[-0.03em] tabular-nums">{f.value}</p>
              <p className="mt-2 text-[12.5px] leading-snug text-faint sm:text-[14px]">{f.label}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="page mt-10">
        <Block n="01" title="The problem">
          <div className="max-w-[64ch] space-y-5 text-[18px] leading-relaxed">
            {p.problem.map((para) => <p key={para}>{para}</p>)}
          </div>
        </Block>

        <Block n="02" title="What I built">
          <ul className="max-w-[70ch] divide-y divide-line border-y border-line">
            {p.built.map((b) => (
              <li key={b} className="flex gap-4 py-3.5 text-[16px] leading-relaxed">
                <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block n="03" title="Architecture">
          {p.architecture.kind === 'image' ? (
            <figure>
              <div className="figure-paper overflow-hidden p-3 sm:p-6">
                <a href={p.architecture.src} target="_blank" rel="noopener noreferrer" aria-label="Open the architecture diagram full size">
                  <img
                    src={p.architecture.src}
                    alt={p.architecture.alt}
                    width={p.architecture.width}
                    height={p.architecture.height}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-auto w-full max-w-[900px]"
                  />
                </a>
              </div>
              <figcaption className="mt-3 text-[14px] text-faint">{p.architecture.caption} Tap to open full size.</figcaption>
            </figure>
          ) : p.architecture.kind === 'cortex' ? (
            <CortexDiagram />
          ) : (
            <HomeledgerDiagram />
          )}
        </Block>

        <Block n="04" title="Key decisions">
          <div className="space-y-10">
            {p.decisions.map((d, k) => (
              <div key={d.title} className="grid gap-3 lg:grid-cols-9">
                <h3 className="text-[18px] font-medium leading-snug lg:col-span-3">
                  <span className="mr-2 font-mono text-[12px] text-faint">{String.fromCharCode(97 + k)}.</span>
                  {d.title}
                </h3>
                <div className="space-y-3 text-[16px] leading-relaxed lg:col-span-6">
                  <p>{d.why}</p>
                  <p className="text-soft">
                    <span className="label mr-2 text-accent">Trade-off</span>
                    {d.tradeoff}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block n="05" title="Hard parts">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
            {p.challenges.map((c) => (
              <div key={c.title} className="bg-paper p-6">
                <h3 className="text-[17px] font-medium leading-snug">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-soft">{c.problem}</p>
                <p className="label mt-5 text-ink">How I solved it</p>
                <p className="mt-2 text-[15px] leading-relaxed">{c.solution}</p>
              </div>
            ))}
          </div>
        </Block>

        {p.screens && (
          <Block n="06" title="Screens">
            <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {p.screens.map((s, k) => (
                <li key={s.src} className="reveal w-[62vw] shrink-0 snap-start sm:w-auto" style={{ '--d': `${(k % 3) * 60}ms` } as CSSProperties}>
                  <figure>
                    <div className="overflow-hidden rounded-[1.4rem] bg-night p-1.5">
                      <img
                        src={s.src}
                        alt={`${p.name}: ${s.caption}`}
                        width={560}
                        height={1211}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-[1.1rem]"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-[14px] text-faint">{s.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block n={p.screens ? '07' : '06'} title="What I’d change next">
          <ul className="max-w-[66ch] space-y-3">
            {p.next.map((n) => (
              <li key={n} className="flex gap-4 text-[16px] leading-relaxed">
                <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-faint" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {/* Next project */}
      <nav aria-label="Next case study" className="mt-10 border-t border-line">
        <Link to={`/work/${next.slug}`} className="group page flex items-end justify-between gap-6 py-16 sm:py-24">
          <div>
            <p className="label">Next case study · {next.index}</p>
            <p className="display mt-4 text-[clamp(2.8rem,7vw,5.5rem)] transition-colors group-hover:text-accent">{next.name}</p>
            <p className="mt-3 max-w-[52ch] text-soft">{next.hook}</p>
          </div>
          <ArrowRight size={40} className="mb-3 hidden shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
        </Link>
      </nav>
    </article>
  );
}
